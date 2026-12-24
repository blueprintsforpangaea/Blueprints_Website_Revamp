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
// Winter 2027: schedule not set yet. Add events when dates are final.
// ============================================================

export const RECRUITMENT = {
  term: 'Winter 2027',
  open: false,
  closedNote: 'Dates coming soon.',
  applyUrl: '',
  interestUrl: 'https://forms.gle/XHo8HhbtSmkMmLqw8',
  eligibility: 'Open to University of Michigan students only.',
  theme: {
    accent: 'navy',
    tagline: '',
    photo: 'fair',
  },
  events: [],
};
