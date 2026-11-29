// ============================================================
// Real coverage. Every `url` below was verified to resolve —
// items the live site publishes as screenshots without a link
// simply omit `url` and render unlinked. Never fill a missing
// link with '#'.
// ============================================================

export const PRESS_ITEMS = [
  {
    id: 'rtbc-gen-z-medical-supplies',
    outlet: 'Reasons to be Cheerful',
    headline: 'Gen Z Is Rescuing Millions in Medical Supplies',
    byline: 'Anika Nayak',
    date: '2026',
    excerpt:
      'Michigan Medicine drops off surplus pallets about every two weeks, and Blueprints handles everything from local hand-offs to ocean-freight shipments.',
    url: 'https://reasonstobecheerful.world/gen-z-is-rescuing-millions-in-medical-supplies/',
  },
  {
    id: 'pursuit-medical-waste',
    outlet: 'The Pursuit · U-M School of Public Health',
    headline: 'Where healthcare and sustainability intersect: The fight against medical waste',
    byline: 'Liya Berry and Ruhi Gulati',
    date: '2025',
    excerpt:
      'Students took pallets of unopened supplies from Michigan Medicine that were headed to the landfill. The equipment was worth over $250,000.',
    url: 'https://sph.umich.edu/pursuit/2025posts/where-healthcare-and-sustainability-intersect-the-fight-against-medical-waste.html',
    featured: true,
  },
  {
    id: 'umich-news-face-shields',
    outlet: 'University of Michigan News',
    headline: 'Student-run nonprofit provides hundreds of excess medical supplies to Ann Arbor hospitals',
    date: '2020',
    excerpt:
      'B4P coordinated the donation of roughly 700 plastic face shields to Ann Arbor healthcare facilities through Crawford Industries and Systematics, Inc.',
    url: 'https://news.umich.edu/student-run-nonprofit-provides-hundreds-of-excess-medical-supplies-to-ann-arbor-hospitals/',
  },
  {
    id: 'michigan-daily-op-ed',
    outlet: 'The Michigan Daily',
    headline: 'Op-Ed: Medical supply reallocation, saving lives and the environment',
    excerpt:
      'On service trips, unequal access to healthcare, and sending surplus supplies to clinics.',
    url: 'https://michigandaily.com/section/viewpoints/op-ed-medical-supply-reallocation-saving-lives-and-environment',
  },
  {
    id: 'ross-covid',
    outlet: 'Michigan Ross',
    headline:
      "Michigan Ross alum's student-run nonprofit at U-M creates local impact through medical supplies donations",
    date: '2020',
    url: 'https://michiganross.umich.edu/news/covid-19-stories-michigan-ross-alum-s-student-run-nonprofit-u-m-creates-local-impact-through',
  },
  {
    id: 'msu-today-sandler',
    outlet: 'MSUToday',
    headline: 'Max Sandler: Making a difference',
    date: '2019',
    excerpt:
      'The chapter may soon bring the rate of medical waste in the entire city of Lansing close to zero.',
    url: 'https://msutoday.msu.edu/news/2019/03/max-sandler-making-a-difference',
  },
  {
    id: 'paisano',
    outlet: 'The Paisano',
    headline: 'Blueprints for Pangaea donates medical supplies to underserved communities',
    url: 'https://paisano-online.com/29924/news/blueprints-for-pangaea-donates-medical-supplies-to-underserved-communities/',
  },
  {
    id: 'barger',
    outlet: 'Barger Leadership Institute · U-M LSA',
    headline: 'Blueprints for Pangaea: Bootcamp Reflection',
    date: '2020',
    url: 'https://courses.lsa.umich.edu/studentvoices/2020/05/20/blueprints-for-pangaea/',
  },
  {
    id: 'global-health-symposium',
    outlet: 'The Michigan Daily',
    headline: 'Former gubernatorial candidate, public health analyst address global health issues',
    excerpt:
      '“While the United States healthcare system proliferates carbon emissions and adds to already copious amounts of waste in global landfills, there’s a clear need — there are people, there are children, abroad.”',
  },
  {
    id: 'overseas-hospitals',
    headline: 'Students send supplies to overseas hospitals',
    excerpt:
      'Coverage of our shipments to hospitals overseas, including Hospital General de México.',
  },
];

// Chapter-side updates the live press page carries alongside coverage.
// Not shown on the Press page any more (team feedback: too thin);
// kept here in case a fuller news section comes back.
export const PRESS_UPDATES = [
  {
    id: 'delonis',
    kind: 'Recent shipment',
    title: 'Delonis Center',
    detail: '100 lbs of supplies delivered to Ann Arbor, at an estimated valuation of $1,300.',
    date: 'April 2025',
  },
  {
    id: 'hs-interns',
    kind: 'High school internship',
    title: 'Summer interns and their passion projects',
    detail:
      'Our high school interns each designed a health equity project over the summer and ran it.',
  },
  {
    id: 'recruitment',
    kind: 'Recruitment',
    title: 'Recruiting at the University of Michigan',
    detail:
      'We recruit every semester. The current dates are on the Get involved page.',
  },
];

// ============================================================
// Papers, articles, and reports written by our own members. Add
// new ones at the top. `url` can point to a PDF in /public, e.g.
// '/papers/2026-medical-waste.pdf'.
//
//   { id, title, authors, venue, date, url, summary }
// ============================================================
export const PUBLICATIONS = [
  {
    id: 'pursuit-medical-waste',
    title: 'Where healthcare and sustainability intersect: The fight against medical waste',
    authors: 'Liya Berry and Ruhi Gulati',
    venue: 'The Pursuit · U-M School of Public Health',
    date: '2025',
    url: 'https://sph.umich.edu/pursuit/2025posts/where-healthcare-and-sustainability-intersect-the-fight-against-medical-waste.html',
  },
];
