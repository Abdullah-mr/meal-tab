// Change the app name, fees and rules here. Nothing else needs editing.
export const APP = {
  name: 'Lancelon',
  tagline: 'Talent without borders.',
  about: 'A global marketplace for Sri Lankan talent.',
  tutoringOnly: true,            // false = bring back other kinds of work, bids, contracts and payments
  contact: '',                   // public email or phone for help, forgotten passwords and account deletion
  storageKey: 'velai_v4',        // internal key from the first version; keep it so saved test data stays
};

// Shared mode. This key is meant to be public: the server checks every request.
export const BACKEND = { url: 'https://zfavhbpggcufhzyklbbo.supabase.co', key: 'sb_publishable_RrGYkUZTdAmTr_N2OtKBQw_2IgUnnDy' };

export const DEFAULT_SETTINGS = {
  expertFee: 10,        // % taken from the expert when a milestone is paid
  clientFee: 5,         // % added to what the client pays
  releaseDays: 7,       // silent client: pay the expert after this many days
  bidsPerMonth: 20,     // free bids per expert per month
  freeTrials: true,     // tutors and experts may offer one free first lesson or small task
  feeFreeUntil: '',     // launch offer: no platform fees up to and including this date (YYYY-MM-DD)
  openJoin: false,      // true = anyone can join; false = only people with the invite link
  reviewProjects: false // true = an admin approves each project before experts see it
};

// teach: true = tutoring. These posts ask for a monthly fee, lesson type and medium.
export const CATEGORIES = [
  { id: "school", name: "Grades 1 to 5", teach: true, skills: ["Scholarship exam", "Mathematics", "English", "Sinhala", "Tamil", "Environmental studies"] },
  { id: "ol", name: "O/L, Grades 6 to 11", teach: true, skills: ["Mathematics", "Science", "English", "Sinhala", "Tamil", "History", "ICT", "Commerce", "Religion"] },
  { id: "al", name: "A/L subjects", teach: true, skills: ["Combined Maths", "Physics", "Chemistry", "Biology", "ICT", "Accounting", "Economics", "Business Studies", "Technology subjects", "Arts subjects"] },
  { id: "intl", name: "Cambridge and Edexcel", teach: true, skills: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Economics", "Business", "Computer Science"] },
  { id: "uni", name: "University subjects", teach: true, skills: ["Medicine and health", "Engineering", "Computing", "Mathematics and statistics", "Business", "Law", "Science"] },
  { id: "lang", name: "Languages", teach: true, skills: ["Spoken English", "IELTS", "Sinhala", "Tamil", "Japanese", "Korean", "German", "French"] },
  { id: "itclass", name: "Computer and IT lessons", teach: true, skills: ["Programming", "Web development", "Networking", "Cybersecurity", "Excel", "Graphic design", "Computer basics"] },
  { id: "prof", name: "Professional exams", teach: true, skills: ["CA", "AAT", "CIMA", "ACCA", "Banking exams", "Government exams"] },
  { id: "arts", name: "Music, art and hobbies", teach: true, skills: ["Music", "Singing", "Dance", "Art", "Chess", "Cookery", "Photography"] },
  { id: "fitness", name: "Fitness and weight loss", teach: true, skills: ["Weight loss", "Personal training", "Yoga", "Zumba and aerobics", "Muscle building", "Healthy eating"] },
  { id: "sports", name: "Sports coaching", teach: true, skills: ["Cricket", "Swimming", "Badminton", "Football", "Athletics", "Martial arts"] },
  { id: "life", name: "Life skills", teach: true, skills: ["Driving", "Public speaking", "Career advice", "Interview practice", "Sewing", "Beauty and make-up"] },
  { id: "otherlearn", name: "Something else to learn", teach: true, skills: ["Other lessons", "Other coaching"] },
  { id: "web", name: "Websites", skills: ["WordPress", "Business site", "Online shop", "React", "Laravel", "Website repair"] },
  { id: "mobile", name: "Mobile apps", skills: ["Android", "iPhone", "Flutter", "React Native", "App store upload"] },
  { id: "software", name: "Software and automation", skills: ["POS system", "Zapier", "AI tools", "Python", "Excel automation", "Custom system"] },
  { id: "it", name: "IT, cloud and security", skills: ["Networks", "Servers", "AWS", "Security check", "Email setup", "Backups"] },
  { id: "design", name: "Design", skills: ["Logo", "UI design", "Social media posts", "Packaging", "Printing design", "Presentation design"] },
  { id: "video", name: "Video, photo and animation", skills: ["Video editing", "Photo editing", "Animation", "Voice-over", "Photography"] },
  { id: "marketing", name: "Digital marketing", skills: ["Facebook ads", "SEO", "Page management", "Google ads", "Email marketing"] },
  { id: "writing", name: "Writing and editing", skills: ["Articles", "Website text", "Proofreading", "CV and cover letter", "Story writing"] },
  { id: "translation", name: "Translation", skills: ["English to Sinhala", "English to Tamil", "Sinhala to Tamil", "Subtitles", "Typing in Sinhala or Tamil"] },
  { id: "office", name: "Office and data entry", skills: ["Data entry", "Typing", "Online assistant", "Customer support", "Web research"] },
  { id: "finance", name: "Accounting and finance", skills: ["Bookkeeping", "Tax files", "Payroll", "Business plan", "Excel reports"] },
  { id: "engineering", name: "Engineering and architecture", skills: ["House plans", "AutoCAD", "3D drawings", "Quantity surveying", "Electrical design"] },
  { id: "data", name: "Data and research", skills: ["Data analysis", "Charts and reports", "Survey design", "Statistics"] },
  { id: "business", name: "Business and sales", skills: ["Sales", "Market research", "HR", "Event planning", "Company registration help"] },
  { id: "otherwork", name: "Something else", skills: ["Other work", "One-time task"] },
];
export const MODES = [['online', 'Online'], ['home', "At the student's home"], ['tutor', "At the tutor's place"]];
export const UNITS = [['job', 'for a project'], ['month', 'a month'], ['hour', 'an hour']];

export const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];
export const LANGUAGES = ['Sinhala', 'Tamil', 'English'];
export const BANKS = ['Bank of Ceylon', 'Commercial Bank', 'DFCC Bank', 'Hatton National Bank', 'Nations Trust Bank', 'NDB Bank', "People's Bank", 'Sampath Bank', 'Seylan Bank'];
