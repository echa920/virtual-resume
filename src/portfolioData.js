// ============================================================================
// All content for the site lives here. Edit this file only.
//
// Fields marked "Common App" mirror that form exactly, including its character
// limits. `null` means "not supplied yet" — the site flags those rather than
// guessing, because a wrong number on an application is worse than a blank one.
// ============================================================================

// Set true only while the content is placeholder. It is real now.
export const isSampleData = false

// UNLISTED — asks search engines not to index the page, so it is reachable by
// people you send the link to but does not turn up in a search for your name.
//
// This is not access control. GitHub Pages serves the site to anyone who
// requests the URL; there is no password and no way to add one on a free
// account. Treat everything here as public, just not advertised.
export const unlisted = true

export const profile = {
  name: 'Pablo Echavarria Builes',
  tagline: 'Class of 2027 · Applying to US universities from Medellín, Colombia',

  // Drop your photo in public/ and point to it, e.g. 'headshot.jpg'.
  photo: '',

  // Your words: first member of your family to attend an American university.
  // Note this is NOT the same as the Common App's "first-generation" status,
  // which asks whether your parents hold a degree at all, from any country.
  badge: 'First in my family to attend a university in the United States',

  intro:
    'Four things have taken most of my time in high school: a newscast I helped ' +
    'build from nothing, a basketball court, Model UN, and code. Click any activity ' +
    'for the version that does not fit in 150 characters.',

  location: 'Medellín, Colombia',

  // Left blank on purpose — this page is public. Add an address you are happy
  // for strangers to have, and it will appear in the contact line.
  email: '',

  school: 'Colegio Montessori Medellín',
  graduationYear: 2027,

  // Colombian secondary school ends at 11th grade — there is no 12th. The
  // Common App still shows a grade 12 checkbox; you simply leave it unticked.
  // Worth stating plainly, because a US reader may otherwise read a missing
  // 12th-grade year as a gap.
  finalGrade: 11,
  systemNote:
    'Colombian secondary school ends at 11th grade, so 11th is my final year.',

  coursework: [
    'Physics',
    'Trigonometry',
    'Calculus',
    'Robotics',
    'Advanced Engineering',
  ],

  // C++ came from the Advanced Engineering course, not the UT PREP camp — the
  // camp repos are all Python. Both are real, they just have different sources.
  programming: ['Python', 'C++'],

  languages: [
    { name: 'Spanish', level: 'Fluent' },
    { name: 'English', level: 'Fluent' },
    { name: 'French', level: 'Fluent' },
  ],

  links: [{ label: 'GitHub', href: 'https://github.com/echa920' }],
}

// The Common App lets you list at most 10 activities and 5 honors.
export const ACTIVITY_LIMIT = 10
export const HONORS_LIMIT = 5

// Common App character limits, enforced by the counters in the UI.
export const LIMITS = {
  position: 50,
  organization: 100,
  description: 150,
  honor: 100,
}

// The pre-2026 Common App "Activity type" dropdown. The 2026–27 form renamed
// these (e.g. 'Athletics (JV or varsity)'), and activities now use the new
// wording exactly as it appears on Pablo's form. Kept for reference only.
export const ACTIVITY_TYPES = [
  'Academic',
  'Art',
  'Athletics: Club',
  'Athletics: JV/Varsity',
  'Career Oriented',
  'Community Service (Volunteer)',
  'Computer/Technology',
  'Cultural',
  'Dance',
  'Debate/Speech',
  'Environmental',
  'Family Responsibilities',
  'Foreign Exchange',
  'Internship',
  'Journalism/Publication',
  'Junior R.O.T.C.',
  'LGBT',
  'Military',
  'Music: Instrumental',
  'Music: Vocal',
  'Religious',
  'Research',
  'Robotics',
  'School Spirit',
  'Science/Math',
  'Social Justice',
  'Student Govt./Politics',
  'Theater/Drama',
  'Work (Paid)',
  'Other Club/Activity',
]

// Common App "Timing of participation" options.
export const TIMING = {
  year: 'During school year',
  break: 'During school break',
  all: 'All year',
}

// Common App honors "level of recognition".
export const HONOR_LEVELS = ['School', 'State/Regional', 'National', 'International']

export const categories = [
  { id: 'academic', label: 'Academic', heading: 'Academic Experiences' },
  { id: 'service', label: 'Charitable', heading: 'Charitable Activities' },
  {
    id: 'extracurricular',
    label: 'Extracurricular',
    heading: 'Extracurricular Activities',
  },
  { id: 'outdoor', label: 'Outdoor', heading: 'Outdoor Experiences' },
]

// ---------------------------------------------------------------------------
// Activities.
//
// `detail` is written strictly from what you told me — nothing invented. It is
// currently thin, and depth is the whole reason to send someone this link
// rather than the form. Expanding it is the highest-value thing left to do.
// ---------------------------------------------------------------------------

export const activities = [
  // ---------------------------------------------------------------- academic
  {
    id: 'ut-prep',
    category: 'academic',
    type: 'Computer or technology',
    position: 'Main Engineer, Mars Rover',
    organization: 'University of Texas at Austin Summer STEM Program',
    description:
      'Built Lelantos, an app linking people by six degrees of separation, and fixed its path logic (7 to 6); coded a Mars rover logging temperatures.',
    // June–July 2026, the summer straight after 10th grade finished.
    grades: [10],
    timing: [TIMING.break],
    hoursPerWeek: 34,
    weeksPerYear: 4,
    continueInCollege: true,
    detail: [
      'A summer STEM program at the University of Texas at Austin in 2026, at about 34 hours a week.',
      'I built Lelantos, an app that links people to one another through six degrees of separation. Its path logic was finding connections in seven steps, and I fixed it so it finds them in six.',
      'I was also the main engineer on a Mars rover, which I coded to log temperatures.',
      'The Python coursework from the program is on GitHub under the UT-Prep-4 organisation, timestamped as I worked through it. It is the closest thing I have to a public record of how I actually learned to code, rather than a claim that I did.',
    ],
    highlights: [
      'Built Lelantos, a six-degrees-of-separation app',
      'Fixed its path logic, from 7 steps to 6',
      'Main engineer on a Mars rover that logs temperatures',
      'Coursework published publicly on GitHub',
    ],
    // Tinkercad drawings: fit 'contain' so the measurements on the edges survive.
    media: [
      { type: 'image', src: 'media/rover-top.png', caption: 'Mars rover, top view in Tinkercad, measured in millimetres', fit: 'contain' },
      { type: 'image', src: 'media/rover-front.png', caption: 'Front view, measured in millimetres', fit: 'contain' },
      { type: 'image', src: 'media/rover-side.png', caption: 'Side view, measured in millimetres', fit: 'contain' },
      { type: 'image', src: 'media/rover-chassis-circuit.png', caption: 'The chassis and the circuit: an Arduino, four motors and two 9V batteries', fit: 'contain', wide: true },
      {
        type: 'video',
        src: 'media/ut-prep-presentation.mp4',
        poster: 'media/ut-prep-presentation-poster.jpg',
        caption: 'Presenting at the UT Austin summer STEM program',
      },
    ],
  },
  {
    id: 'model-un',
    category: 'academic',
    type: 'Debate or speech',
    // Answered "No" to the form's leadership question, so there is no role.
    position: '',
    notRequired: ['position'],
    organization: 'UN Montessori Internal and external committees',
    description:
      'Passed a DISEC resolution regulating autonomous weapons, 17 of 20 votes in favor; Best Delegate, Best Speaker, and Best Argument across 10 conferences',
    grades: [9, 10, 11],
    timing: [TIMING.year],
    hoursPerWeek: 3,
    weeksPerYear: 30,
    continueInCollege: true,
    detail: [
      'Ten Model UN conferences, in my school’s internal committees and in external ones.',
      'In DISEC, the disarmament and international security committee, I passed a resolution regulating autonomous weapons, with 17 of the 20 votes in favor.',
      'Across the ten conferences I won Best Delegate, Best Speaker and Best Argument.',
    ],
    highlights: [
      'DISEC resolution on autonomous weapons passed, 17 of 20 votes',
      '10 conferences',
      'Best Delegate',
      'Best Speaker',
      'Best Argument',
    ],
    media: [
      { type: 'image', src: 'media/model-un-delegate.jpg', caption: 'At a Model UN committee session' },
      { type: 'image', src: 'media/model-un-committee.jpg', caption: 'A Model UN committee in session' },
    ],
  },

  // ----------------------------------------------------------------- service
  {
    id: 'villatina',
    category: 'service',
    type: 'Community service or volunteer work',
    // Answered "No" to the form's leadership question, so there is no role.
    position: '',
    organization: "Villatina Children's Foundation",
    description:
      'Tutored 5 kids weekly for 4 years; all stayed in school, learned to read and play a hard game; founded Puerto Boyacá toy drives, 2023–26.',
    // Left empty deliberately: this is charitable work, not a school activity.
    // Note the Common App's own field means which school YEARS you took part
    // (9th/10th/11th), not marks — so it will still want at least one ticked.
    grades: [],
    notRequired: ['grades', 'position'],
    timing: [TIMING.all],
    hoursPerWeek: 5,
    weeksPerYear: 25,
    continueInCollege: true,
    detail: [
      'Through the Villatina Children’s Foundation in Medellín, I have tutored the same five children every week for four years.',
      'All five have stayed in school. They learned to read, and they learned to play a hard game.',
      'Separately, I founded toy drives in Puerto Boyacá, which ran from 2023 to 2026.',
    ],
    highlights: [
      'Tutored 5 children weekly for 4 years',
      'All 5 stayed in school and learned to read',
      'Founded the Puerto Boyacá toy drives, 2023–26',
    ],
    media: [
      { type: 'image', src: 'media/villatina-game.jpg', caption: 'Playing a game with two of the kids' },
      { type: 'image', src: 'media/villatina-choco-thanks.jpg', caption: 'A thank-you from Chocó for donations from Montessori, part of the toy drives', fit: 'contain' },
    ],
  },

  // --------------------------------------------------------- extracurricular
  {
    id: 'newscast',
    category: 'extracurricular',
    type: 'Journalism or publishing',
    position: 'Co-founder and Head Reporter',
    organization: "Colegio Montessori's News Broadcasting team: MSNN",
    description:
      'Co-founded newscast; head reporter; built student-run broadcast on own website, aired at assembly; 10 episodes, 3,060 viewers, team grew from 6 to 15.',
    grades: [9, 10, 11],
    timing: [TIMING.year],
    hoursPerWeek: 8,
    weeksPerYear: 38,
    continueInCollege: true,
    detail: [
      'MSNN is Colegio Montessori’s student-run newscast. The school had none, so in 2023 a group of us built one. I was one of its founding members, and I am its head reporter.',
      'It runs on its own website, and episodes are aired at school assembly.',
      'So far we have made 10 episodes, with 3,060 viewers. The team started with six people and has grown to fifteen.',
    ],
    highlights: [
      'Co-founder and head reporter',
      '10 episodes, 3,060 viewers',
      'Aired at school assembly',
      'Team grew from 6 to 15',
    ],
    links: [
      {
        label: 'Watch MSNN',
        href: 'https://msnn-montessori-student-news-network.vercel.app/#home',
      },
    ],
    media: [
      {
        type: 'video',
        src: 'media/newscast-1.mp4',
        poster: 'media/newscast-1-poster.jpg',
        caption: 'On camera for MSNN, the school news broadcast',
      },
      {
        type: 'video',
        src: 'media/newscast-2.mp4',
        poster: 'media/newscast-2-poster.jpg',
        caption: 'Recording an MSNN segment at school',
      },
    ],
  },
  {
    id: 'basketball',
    category: 'extracurricular',
    type: 'Athletics (JV or varsity)',
    sport: 'Basketball',
    position: 'Captain, school team and UBK club (4 years each)',
    organization: "Colegio Montessori's Basketball team and UBK team",
    description:
      '5x school champs, 2024 state, 2022 national titles; as captain, rebuilt training to end infighting; won 2026 Barranquilla tournament, lost only once',
    grades: [9, 10, 11],
    timing: [TIMING.all],
    hoursPerWeek: 11,
    weeksPerYear: 40,
    continueInCollege: true,
    detail: [
      'Seven years of basketball across two teams: Colegio Montessori’s school team and the UBK club team.',
      'With the school team we have won five school championships, a state title in 2024 and a national title in 2022. We won the Barranquilla tournament twice, in 2024 and again in 2026, when we lost only once.',
      'I have been captain of both teams for four years, the school team and the UBK club team. When the school team was fighting among itself, I rebuilt the way we trained to put an end to it.',
      'Individually, I was named MVP at the Miami Heat basketball camp and at the Barranquilla international games. At the Miami Heat camp I also won the Best Teammate Award.',
    ],
    highlights: [
      '5 school championships',
      '2024 state title, 2022 national title',
      'Barranquilla champions twice, 2024 and 2026',
      'Captain of the school team for four years',
      'Captain of the UBK club team for four years',
      'MVP and Best Teammate Award, Miami Heat camp',
      'MVP, Barranquilla international games',
    ],
    media: [
      { type: 'image', src: 'media/basketball-barranquilla-2026.jpg', caption: 'Champions, British International School games, Barranquilla, 2026' },
      { type: 'image', src: 'media/basketball-barranquilla-2024.jpg', caption: 'Champions, British International School games, Barranquilla, 2024' },
      { type: 'image', src: 'media/basketball-lab-2023.jpg', caption: 'Champions, LAB tournament, 2023' },
      { type: 'image', src: 'media/basketball-game.jpg', caption: 'Playing for Colegio Montessori' },
      { type: 'image', src: 'media/basketball-team-medals.jpg', caption: 'With teammates after a tournament' },
      { type: 'image', src: 'media/basketball-heat-camp-2024.jpg', caption: 'Best Teammate Award, Miami Heat camp, 2024' },
      {
        type: 'video',
        src: 'media/basketball-3x3.mp4',
        poster: 'media/basketball-3x3-poster.jpg',
        caption: '3x3 tournament, FIBA 3x3 Tour Colombia',
      },
      {
        type: 'video',
        src: 'media/basketball-coliseum.mp4',
        poster: 'media/basketball-coliseum-poster.jpg',
        caption: 'Game footage, indoor coliseum',
      },
      {
        type: 'video',
        src: 'media/basketball-outdoor-court.mp4',
        poster: 'media/basketball-outdoor-court-poster.jpg',
        caption: 'Game footage, outdoor court',
      },
      {
        type: 'video',
        src: 'media/basketball-game-2025.mp4',
        poster: 'media/basketball-game-2025-poster.jpg',
        caption: 'Game footage, 2025',
      },
    ],
  },
  {
    id: 'robotics',
    category: 'extracurricular',
    type: 'Robotics',
    // Answered "No" to the form's leadership question, so there is no role.
    position: '',
    notRequired: ['position'],
    organization: "Colegio Montessori's VEX Robotics team",
    description:
      'Built launcher myself; fixed ball jams and chain derails mid-match; coded firing sequence and trained the driver; 4th of 16 nationally.',
    grades: [10],
    timing: [TIMING.year],
    hoursPerWeek: 6,
    weeksPerYear: 38,
    continueInCollege: true,
    detail: [
      'On Colegio Montessori’s VEX Robotics team, I built our robot’s launcher myself.',
      'During matches I was the one keeping it running: clearing ball jams and fixing chain derails mid-match.',
      'I also coded the firing sequence and trained our driver to use it. We finished 4th of 16 teams nationally.',
      'Robotics is also one of my formal courses at school, so the competition work and the coursework fed each other.',
    ],
    highlights: [
      'Built the launcher myself',
      'Coded the firing sequence and trained the driver',
      'Fixed jams and derails mid-match',
      '4th of 16 nationally',
    ],
    media: [
      { type: 'image', src: 'media/robotics-team.jpg', caption: 'With the VEX Robotics team and our robot' },
      { type: 'image', src: 'media/robotics-drivetrain.jpg', caption: 'Close-up of the robot’s chains and drive wheels', fit: 'contain' },
      {
        type: 'video',
        src: 'media/robotics-robot-walkaround.mp4',
        poster: 'media/robotics-robot-walkaround-poster.jpg',
        caption: 'A walk around the robot',
      },
      {
        type: 'video',
        src: 'media/robotics-launcher-test.mp4',
        poster: 'media/robotics-launcher-test-poster.jpg',
        caption: 'Testing the robot with a ball',
      },
      {
        type: 'video',
        src: 'media/robotics-awards-eia.mp4',
        poster: 'media/robotics-awards-eia-poster.jpg',
        caption: 'Awards ceremony at Universidad EIA',
      },
    ],
  },
  {
    id: 'band',
    category: 'extracurricular',
    type: 'Art',
    position: 'First Chair, Trumpet',
    organization: "Colegio Montessori's school band",
    description:
      "First chair in trumpet: played the Colombian and school anthems for the governor; mentored 5 peers who performed at the school's 50th anniversary.",
    // Timing and college plans still to confirm.
    grades: [9, 10, 11],
    timing: [TIMING.year],
    hoursPerWeek: 5,
    weeksPerYear: 40,
    continueInCollege: false,
    detail: [
      'I play trumpet in Colegio Montessori’s school band, as first chair, and I have earned straight A’s in band.',
      'We played the Colombian national anthem and the school anthem for the governor.',
      'I also mentored five of my peers, who went on to perform at the school’s 50th anniversary.',
    ],
    highlights: [
      'First chair, trumpet',
      'Straight A’s in band',
      'Played the anthems for the governor',
      'Mentored 5 peers who performed at the 50th anniversary',
    ],
    media: [
      { type: 'image', src: 'media/band-trumpet.jpg', caption: 'On trumpet with the school band', focus: 'center 85%' },
      {
        type: 'video',
        src: 'media/band-trumpet-playing.mp4',
        poster: 'media/band-trumpet-playing-poster.jpg',
        caption: 'Playing trumpet with the school band',
      },
    ],
  },

  // ----------------------------------------------------------------- outdoor
  {
    id: 'ranch',
    category: 'outdoor',
    type: 'Family responsibilities',
    position: 'Co-owner, cattle ranch',
    // Left blank on the form: there is no organization for this one. The
    // website-only title stands in for it as the heading.
    title: 'Cattle ranch',
    organization: '',
    notRequired: ['organization'],
    description:
      'Co-own a farm stake: run records, money, and sales for my half; also manage births, health checks, pasture care, and cattle bought/sold at 4 auctions.',
    // All of high school, and long before it. Timing and college plans still
    // to confirm.
    grades: [9, 10, 11],
    timing: [TIMING.all],
    hoursPerWeek: 5,
    weeksPerYear: 45,
    continueInCollege: false,
    detail: [
      'The farm has been part of my life for as long as I can remember. Today I co-own a stake in it. My half is mine to run: I keep its records, handle its money and make its sales.',
      'Beyond the books, I manage births, health checks and pasture care, and I have bought and sold cattle at four auctions.',
    ],
    highlights: [
      'Co-owner of a farm stake',
      'Records, money and sales for my half',
      'Births, health checks and pasture care',
      'Cattle bought and sold at 4 auctions',
    ],
    media: [
      { type: 'image', src: 'media/ranch-horses-cattle.jpg', caption: 'Horses and cattle at the farm' },
      { type: 'image', src: 'media/ranch-mule-herd.jpg', caption: 'Out with the herd on a mule, a few years back' },
      {
        type: 'video',
        src: 'media/ranch-river-ride.mp4',
        poster: 'media/ranch-river-ride-poster.jpg',
        caption: 'Riding through a river on horseback',
      },
      {
        type: 'video',
        src: 'media/ranch-round-pen.mp4',
        poster: 'media/ranch-round-pen-poster.jpg',
        caption: 'Riding in the round pen',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Honors. The Common App gives you FIVE, at 100 characters each, and asks for
// the grade level and the level of recognition for every one.
// ---------------------------------------------------------------------------

export const honors = [
  {
    id: 'mun-awards',
    title: 'Model UN: Best Delegate, Best Speaker, Best Argument',
    grades: [9, 10, 11],
    // Won at school and regional conferences; the form takes one level, so the highest.
    level: 'State/Regional',
  },
  {
    id: 'character-counts',
    title: 'Character Counts Award of the Year',
    grades: [],
    level: 'School',
  },
  {
    id: 'mvp-barranquilla',
    title: 'MVP, Barranquilla International Games (basketball)',
    grades: [11],
    level: 'International',
  },
  {
    id: 'state-champions',
    title: 'State Basketball Champions, Colegio Montessori team (2024)',
    grades: [9],
    level: 'State/Regional',
  },
  {
    id: 'mvp-miami',
    title: 'MVP and Best Teammate Award, Miami Heat Basketball Camp',
    grades: [9],
    level: 'International',
  },
]
