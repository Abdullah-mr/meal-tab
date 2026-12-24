// Change the app name, fees and rules here. Nothing else needs editing.
export const APP = {
  name: 'Lancelon',
  tagline: 'Talent without borders.',
  about: 'A global marketplace for Sri Lankan talent.',
  storageKey: 'velai_v1',        // internal key from the first version; keep it so saved test data stays
};

// Shared mode. This key is meant to be public: the server checks every request.
export const BACKEND = { url: 'https://zfavhbpggcufhzyklbbo.supabase.co', key: 'sb_publishable_RrGYkUZTdAmTr_N2OtKBQw_2IgUnnDy' };

export const DEFAULT_SETTINGS = {
  expertFee: 10,        // % taken from the expert when a milestone is paid
  clientFee: 5,         // % added to what the client pays
  releaseDays: 7,       // silent client: pay the expert after this many days
  bidsPerMonth: 20,     // free bids per expert per month
  reviewProjects: false // true = an admin approves each project before experts see it
};

export const CATEGORIES = [
  { id: 'web', name: 'Websites', skills: ['WordPress', 'Business site', 'Online shop', 'React', 'Laravel', 'Website repair'] },
  { id: 'mobile', name: 'Mobile apps', skills: ['Android', 'iPhone', 'Flutter', 'React Native', 'App store upload'] },
  { id: 'software', name: 'Software and automation', skills: ['POS system', 'Zapier', 'AI tools', 'Python', 'Excel automation', 'Custom system'] },
  { id: 'design', name: 'Design', skills: ['Logo', 'UI design', 'Social media posts', 'Packaging', 'Video editing'] },
  { id: 'marketing', name: 'Digital marketing', skills: ['Facebook ads', 'SEO', 'Page management', 'Google ads', 'Content writing'] },
  { id: 'it', name: 'IT, cloud and security', skills: ['Networks', 'Servers', 'AWS', 'Security check', 'Email setup', 'Backups'] },
];

export const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];
export const LANGUAGES = ['Sinhala', 'Tamil', 'English'];
export const BANKS = ['Bank of Ceylon', 'Commercial Bank', 'DFCC Bank', 'Hatton National Bank', 'Nations Trust Bank', 'NDB Bank', "People's Bank", 'Sampath Bank', 'Seylan Bank'];
