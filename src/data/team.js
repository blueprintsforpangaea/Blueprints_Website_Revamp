// ============================================================
// National leadership, from the Winter 2027 tab of R-Roster (the
// members sheet in the B4P Drive). Update this file when a new
// semester's tab is added.
// ============================================================

export const C_SUITE = [
  { name: 'Sahran Hassan',   role: 'Chief Executive Officer' },
  { name: 'Stacey Liu',      role: 'Chief Operating Officer' },
  { name: 'Arnav Akhaury',   role: 'Chief Financial Officer' },
  { name: 'Vishnav Ramesh',  role: 'Chief Technology Officer' },
  { name: 'Yug Patel',       role: 'Chief Development Officer' },
  { name: 'Aisha Tokovic',   role: 'Chief of Expansion' },
  { name: 'Anjali Kakarla',  role: 'Chief of Staff' },
];

export const VICE_PRESIDENTS = [
  { name: 'Daniel Su',           role: 'VP of Development' },
  { name: 'Rajas Visal',         role: 'VP of Operations' },
  { name: 'Ritvik Sampath',      role: 'VP of Finance' },
  { name: 'Rhea Chokhalingam',   role: 'VP of Technology' },
  { name: 'Aditya Chada',        role: 'VP of Expansion' },
  { name: 'Gemma Galdon Ordas',  role: 'VP of Internal' },
];

// Each expansion manager supports named chapters week to week.
export const EXPANSION_MANAGERS = [
  { name: 'Belinda Chang',   role: 'U-Miami Medical & Utah Medicine' },
  { name: 'Timothy Jho',     role: 'Ohio State & USC' },
  { name: 'LolaRose Song',   role: 'Michigan State & Penn' },
  { name: 'Navya Yerrapu',   role: 'Wayne State & NYU' },
  { name: 'Prisha Shah',     role: 'UVA' },
  { name: 'Sonia Patel',     role: 'Cornell & Nebraska Omaha' },
  { name: 'Sai Tallapally',  role: 'Rutgers & UC Berkeley' },
];

export const BOARD = [
  { name: 'Ben Rathi',      role: 'Director, Founder' },
  { name: 'James Ha',       role: 'Director' },
  { name: 'Elliane Siebert', role: 'Director' },
  { name: 'Anurag Bolneni', role: 'Director' },
  { name: 'Sana Shah',      role: 'Director' },
  { name: 'Hadi Juratli',   role: 'Director' },
  { name: 'Grant Veldhuis', role: 'Director' },
  { name: 'Maya Nassif',    role: 'Director' },
];

// Analysts at headquarters (Ann Arbor), from the Winter 2027 tab of
// R-Roster. Names only. Members on a semester off (Amy Mui, Ajan
// Arora, Divya Balaji, Lexy Aguirre) are left off until they're back.
export const SENIOR_ANALYSTS = [
  'Aakash Gummidela', 'Romel Patel', 'Liya Berry', 'Rahul Nanwani', 'Katelyn Knickerbocker',
  'Rohan Kolli', 'Sania Azhar', 'Farhan Ibrahim', 'Russell Day', 'Mia Zhong',
  'Philip Hadiwidjaja', 'Yusuf Halilovic', 'Missole Doe', 'Max Hampel', 'Devarshi Dalal',
  'Rishi Garigipati', 'Samaria Noel', 'Jacqueline Suarez', 'Grisham Halapeti', 'Jia Anand',
  'Lasya Kolli',
];

// The roster also lists Navya Yerrapu, Prisha Shah, and Sai Tallapally
// here; they appear once, as expansion managers.
export const ANALYSTS = [
  'Caleb Knickerbocker', 'Addison Richmond', 'Ansh Khosa', 'Neel Bangera', 'Madi Ashmead',
  'Clinton Brenner', 'Ayush Patel',
];

// Shown as headshot grids under leadership; initials until a photo
// is added to src/assets/team.
export const ANALYST_GROUPS = [
  { id: 'senior-analysts', title: 'Senior Analysts', names: SENIOR_ANALYSTS },
  { id: 'analysts', title: 'Analysts', names: ANALYSTS },
];

// Grouped for rendering. Headshots live in src/assets/team (see
// headshots.js).
export const LEADERSHIP_GROUPS = [
  { id: 'c-suite',   title: 'C-Suite',            people: C_SUITE },
  { id: 'vps',       title: 'Vice Presidents',    people: VICE_PRESIDENTS },
  { id: 'expansion', title: 'Expansion Managers', people: EXPANSION_MANAGERS },
  { id: 'board',     title: 'Board of Directors', people: BOARD },
];
