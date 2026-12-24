// ============================================================
// Headquarters recruitment, one semester at a time. Update this
// file each semester; the Get Involved page renders it as is.
//
//   term     — the semester shown in the heading
//   open     — true while applications are being accepted
//   closedNote — shown in place of the apply button when open is false
//   applyUrl — the application form (shown only while open)
//   interestUrl — interest form for hearing about the next cycle
//                (shown only while closed; leave '' to hide)
//   events   — in date order; `required` marks must-attend events
//   theme    — how this cycle looks:
//                accent  'navy' | 'indigo' | 'blue' (brand colors only)
//                tagline one line under the heading (optional)
//                photo   file name in src/assets/images/recruitment/,
//                        without the extension, e.g. 'fa26'
//
// Winter 2027 schedule from the recruitment team (Dec 2026). TBA items
// still need dates; internal hashes and interviews are left off on purpose.
//
//   announcement — the bar across the top of every page
//                show false hides it; visitors who close it don't see it
//                again until the term changes
// ============================================================

export const RECRUITMENT = {
  term: 'Winter 2027',
  open: false,
  closedNote: 'Applications open soon.',
  applyUrl: '',
  interestUrl: 'https://forms.gle/XHo8HhbtSmkMmLqw8',
  eligibility: 'Open to University of Michigan students only.',
  theme: {
    accent: 'navy',
    tagline: '',
    photo: 'fair',
  },
  events: [
    { name: 'Winterfest', date: 'Jan. 13', time: '4–7 PM', place: 'Rogel Ballroom, table 19' },
    { name: 'Ross Meet the Clubs', date: 'Jan. 19', time: '6–9:30 PM', place: 'Ross' },
    { name: 'Mass Meeting', date: 'Jan. 21', time: '6–7 PM', place: 'Forum Hall' },
    { name: 'Meet the Departments', date: 'TBA', required: true },
    { name: 'Application Workshop', date: 'Jan. 28', time: '6–7 PM', place: 'Zoom' },
    { name: 'Applications due', date: 'TBA', deadline: true },
    { name: 'Game Night', date: 'Feb. 2', time: '6–9 PM', place: 'Vandenberg Room, Michigan League' },
  ],
  announcement: {
    show: true,
    text: 'Winter 2027 recruitment!',
    linkText: 'Interest form',
  },
};
