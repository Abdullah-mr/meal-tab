"""Accent Studio: upload a video, speak in your own accent, get a deep American voice-over.
Run:  pip install -r requirements.txt   then   python app.py
"""
import os, re, shutil, subprocess, tarfile, tempfile, urllib.request
from functools import lru_cache
from pathlib import Path

import gradio as gr
import imageio_ffmpeg
import numpy as np
import soundfile as sf

MODELS = Path(os.environ.get("ACCENT_MODELS", Path(__file__).parent / "models"))
KOKORO = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
SHERPA = "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/"
ASR = "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8"
FFMPEG = shutil.which("ffmpeg") or imageio_ffmpeg.get_ffmpeg_exe()
SR = 24000
THREADS = max(2, os.cpu_count() or 2)
VOICES = {
    "Onyx (deep)": "am_onyx",
    "Michael (warm, professional)": "am_michael",
    "Fenrir (strong)": "am_fenrir",
    "Adam (low, plain)": "am_adam",
    "Eric (neutral)": "am_eric",
    "Puck (lively)": "am_puck",
}


# ---------- helpers ----------
def ffmpeg(*args, cwd=None):
    r = subprocess.run([FFMPEG, "-y", "-hide_banner", *map(str, args)],
                       capture_output=True, text=True, errors="replace", cwd=cwd)
    if r.returncode:
        raise gr.Error("Video processing failed: " + r.stderr.strip()[-300:])


def duration(path):
    r = subprocess.run([FFMPEG, "-hide_banner", "-i", str(path)],
                       capture_output=True, text=True, errors="replace")
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r.stderr)
    return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]) if m else 0.0


def has_audio(path):
    r = subprocess.run([FFMPEG, "-hide_banner", "-i", str(path)],
                       capture_output=True, text=True, errors="replace")
    return "Audio:" in r.stderr


def fetch(url, name=None):
    MODELS.mkdir(parents=True, exist_ok=True)
    dest = MODELS / (name or url.rsplit("/", 1)[1])
    if not dest.exists():
        print("Downloading", dest.name, "(first run only)...")
        part = dest.with_suffix(dest.suffix + ".part")
        urllib.request.urlretrieve(url, part)
        part.rename(dest)
    return dest


@lru_cache(1)
def recognizer():
    import sherpa_onnx
    d = MODELS / ASR
    if not (d / "tokens.txt").exists():
        archive = fetch(SHERPA + ASR + ".tar.bz2")
        with tarfile.open(archive) as t:
            t.extractall(MODELS, filter="data")
        archive.unlink()
    return sherpa_onnx.OfflineRecognizer.from_transducer(
        encoder=str(d / "encoder.int8.onnx"), decoder=str(d / "decoder.int8.onnx"),
        joiner=str(d / "joiner.int8.onnx"), tokens=str(d / "tokens.txt"),
        num_threads=THREADS, model_type="nemo_transducer")


@lru_cache(1)
def tts():
    from kokoro_onnx import Kokoro
    return Kokoro(str(fetch(KOKORO + "kokoro-v1.0.onnx")), str(fetch(KOKORO + "voices-v1.0.bin")))


def stamp(t):
    ms = int(round(t * 1000))
    return f"{ms // 60000:02d}:{ms % 60000 / 1000:06.3f}"


def parse(script):
    rows = []
    for n, line in enumerate(script.splitlines(), 1):
        if not line.strip():
            continue
        m = re.match(r"\s*(\d+):([\d.]+)\s*-\s*(\d+):([\d.]+)\s*\|(.*)", line)
        if not m:
            raise gr.Error(f"Line {n} lost its time label. It should look like: 00:01.200 - 00:04.500 | your words")
        if m[5].strip():
            rows.append((int(m[1]) * 60 + float(m[2]), int(m[3]) * 60 + float(m[4]), m[5].strip()))
    if not rows:
        raise gr.Error("There is no text to speak.")
    return sorted(rows)


# ---------- step 1: speech to text ----------
def speech_spans(x):
    import sherpa_onnx
    cfg = sherpa_onnx.VadModelConfig()
    cfg.silero_vad.model = str(fetch(SHERPA + "silero_vad.onnx"))
    cfg.silero_vad.min_silence_duration = 0.35
    cfg.silero_vad.max_speech_duration = 15
    cfg.sample_rate = 16000
    vad = sherpa_onnx.VoiceActivityDetector(cfg, buffer_size_in_seconds=60)
    spans = []

    def drain():
        while not vad.empty():
            s = vad.front.start
            spans.append([s, s + len(vad.front.samples)])
            vad.pop()

    for i in range(0, len(x) - 511, 512):
        vad.accept_waveform(x[i:i + 512])
        drain()
    vad.flush()
    drain()
    merged = []
    for s, e in spans:   # join fragments split by a tiny pause
        if merged and s - merged[-1][1] < 0.45 * 16000 and e - merged[-1][0] < 12 * 16000:
            merged[-1][1] = e
        else:
            merged.append([s, e])
    return merged


def transcribe(video, voice, progress=gr.Progress()):
    if not video:
        raise gr.Error("Upload a video first.")
    source = voice or video
    if not has_audio(source):
        raise gr.Error("This video has no sound. Record your voice in the box next to it.")
    progress(0.05, desc="Loading speech recognition (big download on first run)")
    rec = recognizer()
    with tempfile.TemporaryDirectory() as d:
        ffmpeg("-i", source, "-vn", "-ac", 1, "-ar", 16000, f"{d}/a.wav")
        x, _ = sf.read(f"{d}/a.wav", dtype="float32")
    spans, lines = speech_spans(x), []
    for i, (s, e) in enumerate(spans):
        progress(0.2 + 0.8 * i / len(spans), desc="Listening")
        st = rec.create_stream()
        clip = x[max(0, s - 1600):e + 1600]
        st.accept_waveform(16000, np.concatenate([clip, np.zeros(4800, "float32")]))
        rec.decode_stream(st)
        if st.result.text.strip():
            lines.append(f"{stamp(s / 16000)} - {stamp(e / 16000)} | {st.result.text.strip()}")
    if not lines:
        raise gr.Error("I couldn't hear any speech. Try a louder recording.")
    return "\n".join(lines)


# ---------- step 2: text to American voice ----------
def deepen(x, semitones):
    """Lower pitch and resonance together, keeping the speaking speed."""
    if semitones < 0.05:
        return x
    f = 2 ** (-semitones / 12)
    with tempfile.TemporaryDirectory() as d:
        sf.write(f"{d}/i.wav", x, SR)
        ffmpeg("-i", f"{d}/i.wav", "-af",
               f"asetrate={int(SR * f)},aresample={SR},atempo={1 / f:.6f}", f"{d}/o.wav")
        return sf.read(f"{d}/o.wav", dtype="float32")[0]


def say(text, voice, speed):
    return tts().create(text, voice=voice, speed=float(speed), lang="en-us")[0].astype("float32")


def preview(voice, depth):
    x = say("Hello, and welcome. This is how your video will sound.", VOICES[voice], 1.0)
    return SR, (np.clip(deepen(x, depth), -1, 1) * 32767).astype("int16")


def build_track(rows, voice, depth, progress=lambda *a, **k: None):
    clips, placed, cursor = [], [], 0.0
    for i, (start, end, text) in enumerate(rows):
        progress(0.05 + 0.75 * i / len(rows), desc=f"Speaking line {i + 1} of {len(rows)}")
        at = max(start, cursor)
        limit = rows[i + 1][0] - 0.12 if i + 1 < len(rows) else float("inf")
        want = max(end - at, 0.4)            # how long the speaker took
        x = say(text, voice, 1.0)
        ratio = len(x) / SR / want
        speed = min(1.25, max(0.88, ratio))  # follow the speaker, within natural limits
        if len(x) / SR / speed > limit - at:  # would run into the next line
            speed = min(1.35, max(speed, len(x) / SR / max(limit - at, 0.3)))
        if abs(speed - 1) > 0.03:
            x = say(text, voice, speed)
        x = deepen(x, depth)
        clips.append((int(at * SR), x))
        cursor = at + len(x) / SR
        placed.append((at, cursor, text))
        cursor += 0.08
    out = np.zeros(max(a + len(x) for a, x in clips), "float32")
    for a, x in clips:
        out[a:a + len(x)] += x
    return out, placed


def srt(placed):
    def t(v):
        ms = int(round(v * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    return "\n".join(f"{i}\n{t(a)} --> {t(b)}\n{x}\n" for i, (a, b, x) in enumerate(placed, 1))


def make_video(video, recorded, script, voice, depth, subs, keep, progress=gr.Progress()):
    if not video:
        raise gr.Error("Upload a video first.")
    rows = parse(script or "")
    track, placed = build_track(rows, VOICES[voice], depth, progress)
    progress(0.85, desc="Building the video")
    out = Path(tempfile.mkdtemp(prefix="accent_"))
    sf.write(out / "voice.wav", track, SR)
    (out / "subtitles.srt").write_text(srt(placed), encoding="utf-8")
    video = os.path.abspath(video)
    vlen = duration(video)
    extra = len(track) / SR - vlen
    vf = []
    if extra > 0.05:                         # voice outlasts picture: hold the last frame
        vf.append(f"tpad=stop_mode=clone:stop_duration={extra + 0.3:.2f}")
    if subs:
        vf.append("subtitles=subtitles.srt:force_style='FontSize=18,Outline=1.5,MarginV=28'")
    voice_fx = "[1:a]loudnorm=I=-16:TP=-1.5,aresample=48000,apad[v]"
    # The video's own sound can only be kept if the speech was recorded separately.
    if keep and recorded and has_audio(video):
        graph = voice_fx + ";[0:a]volume=0.15,aresample=48000,apad[b];[v][b]amix=2:duration=first:normalize=0[a]"
    else:
        graph = voice_fx.replace("[v]", "[a]")
    vcodec = ["-vf", ",".join(vf), "-c:v", "libx264", "-crf", 19, "-preset", "veryfast",
              "-pix_fmt", "yuv420p"] if vf else ["-c:v", "copy"]
    total = max(vlen, len(track) / SR + 0.3 if extra > 0.05 else 0)
    ffmpeg("-i", video, "-i", "voice.wav", "-filter_complex", graph, "-map", "0:v:0", "-map", "[a]",
           *vcodec, "-c:a", "aac", "-b:a", "192k", "-t", f"{total:.3f}",
           "-movflags", "+faststart", "american_voice.mp4", cwd=out)
    f = str(out / "american_voice.mp4")
    return f, [f, str(out / "subtitles.srt"), str(out / "voice.wav")]


# ---------- screen ----------
with gr.Blocks(title="Accent Studio") as demo:
    gr.Markdown("# Accent Studio\nSpeak in your own accent. Get a deep American voice on your video.")
    with gr.Row():
        video = gr.Video(label="1. Upload your video", sources=["upload"])
        voice_in = gr.Audio(label="Record or upload your voice (leave empty if you already speak in the video)",
                            sources=["microphone", "upload"], type="filepath")
    b1 = gr.Button("2. Turn my speech into text", variant="primary")
    script = gr.Textbox(label="3. Correct any wrong words (leave the times as they are)", lines=8)
    with gr.Row():
        voice = gr.Dropdown(list(VOICES), value="Onyx (deep)", label="Voice")
        depth = gr.Slider(0, 4, value=1, step=0.5, label="Extra depth (above 2 can sound artificial)")
    with gr.Row():
        subs = gr.Checkbox(False, label="Show subtitles on the video")
        keep = gr.Checkbox(False, label="Keep the video's own sound quietly (only with a separate recording)")
    b0 = gr.Button("Hear a sample of this voice")
    sample = gr.Audio(label="Voice sample")
    b2 = gr.Button("4. Make my video", variant="primary")
    result = gr.Video(label="Finished video")
    files = gr.Files(label="Downloads: video, subtitles, voice only")
    b1.click(transcribe, [video, voice_in], script)
    b0.click(preview, [voice, depth], sample)
    b2.click(make_video, [video, voice_in, script, voice, depth, subs, keep], [result, files])

if __name__ == "__main__":
    demo.queue().launch(share=bool(os.environ.get("ACCENT_SHARE")))
