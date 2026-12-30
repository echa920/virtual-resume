// ============================================================================
// All content for the site lives here. Edit this file only.
//
// Fields marked "Common App" mirror that form exactly, including its character
// limits. `null` means "not supplied yet" — the site flags those rather than
// guessing, because a wrong number on an application is worse than a blank one.
// ============================================================================

// UNLISTED — asks search engines not to index the page, so it is reachable by
// people you send the link to but does not turn up in a search for your name.
//
// This is not access control. GitHub Pages serves the site to anyone who
// requests the URL; there is no password and no way to add one on a free
// account. Treat everything here as public, just not advertised.
export const unlisted = true

export const profile = {
  name: 'Pablo Echavarria Builes',
  major: 'Mechanical Engineering',
  roles: ['Aspiring Mechanical Engineer', 'Builder', 'Leader'],
  motto: 'Building, experimenting, and finding solutions to real-world problems.',

  // The hero picture. Swap in a headshot any time: drop it in public/media/
  // and change src, alt and caption. `focus` picks which part survives the crop.
  photo: {
    src: 'media/basketball-barranquilla-2026.jpg',
    alt: 'Pablo holding a trophy and medal at the Barranquilla International Games',
    caption: 'Barranquilla International Games, 2026',
    focus: 'center 30%',
  },

  // Your words: first member of your family to attend an American university.
  // Note this is NOT the same as the Common App's "first-generation" status,
  // which asks whether your parents hold a degree at all, from any country.
  badge: 'First in my family to attend a university in the United States',

  intro:
    'I’m a student at Colegio Montessori in Medellín, Colombia, applying to study ' +
    'Mechanical Engineering. I built the launcher on my school’s VEX robot, was the ' +
    'main engineer on a Mars rover at a UT Austin summer program, have captained two ' +
    'basketball teams, co-founded my school’s newscast, and co-own a stake in my ' +
    'family’s cattle ranch.',

  // Four numbers a reader can check against the rest of the page.
  quickFacts: [
    { value: '4th of 16', label: 'VEX Robotics, national' },
    { value: '8.93 / 10', label: 'Grade 11 GPA' },
    { value: '4 years', label: 'Captain of two basketball teams' },
    { value: '3,060', label: 'MSNN viewers' },
  ],

  location: 'Medellín, Colombia',

  // Left blank on purpose — this page is public. Add an address you are happy
  // for strangers to have, and it will appear in the footer.
  email: '',

  // Lives in public/. Rebuilt from resume/resume.html — see the note there.
  resume: 'Pablo-Echavarria-Builes-Resume.pdf',

  school: 'Colegio Montessori Medellín',
  graduationYear: 2027,

  // Grade 11 figures, on the school's own 10-point scale. Deliberately not
  // converted to a US 4.0 GPA: that conversion is the university's to make.
  gpa: '8.93 / 10',
  gpaLabel: 'Grade 11 GPA (10-point scale)',
  classRank: '16th of 67',

  // Colombian secondary school ends at 11th grade — there is no 12th. The
  // Common App still shows a grade 12 checkbox; you simply leave it unticked.
  // Worth stating plainly, because a US reader may otherwise read a missing
  // 12th-grade year as a gap.
  finalGrade: 11,
  systemNote:
    'Colombia’s secondary education system ends after Grade 11, so Grade 11 is my final year of high school.',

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

// Where each activity appears on the page. Engineering activities are shown
// through `projects` below, so their section only places their Common App
// entry; the others render as entries in their section, in commonAppOrder.
export const sections = [
  { id: 'engineering', label: 'Engineering', heading: 'Engineering and technical work' },
  { id: 'leadership', label: 'Leadership', heading: 'Leadership and activities' },
  { id: 'community', label: 'Community', heading: 'Community and responsibility' },
  { id: 'more', label: 'More', heading: 'Additional activities' },
]

// The order the activities appear in Pablo's Common App, for the ?form view.
export const commonAppOrder = [
  'basketball',
  'newscast',
  'model-un',
  'ut-prep',
  'band',
  'villatina',
  'robotics',
  'ranch',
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
    section: 'engineering',
    // Website-only display fields (the Common App ones follow).
    title: 'UT Austin Summer STEM Program',
    subtitle: 'University of Texas at Austin',
    role: 'Main engineer, Mars rover',
    when: 'Summer 2026',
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
      'The STEM Academy in Engineering and Computer Science, part of the University of Texas at Austin Summer STEM Program. Four weeks at about 34 hours a week; I completed it on July 23, 2026.',
      'I built Lelantos, an app that links people to one another through six degrees of separation. Its path logic was finding connections in seven steps, and I fixed it so it finds them in six.',
      'I was also the main engineer on a Mars rover, which I coded to log temperatures.',
      'The Python coursework from the program is on GitHub under the UT-Prep-4 organisation, timestamped as I worked through it. It is the closest thing I have to a public record of how I actually learned to code, rather than a claim that I did.',
    ],
    highlights: [
      'Built Lelantos, a six-degrees-of-separation app',
      'Fixed its path logic, from 7 steps to 6',
      'Main engineer on a Mars rover that logs temperatures',
      'Completed the STEM Academy, July 2026',
      'Coursework published publicly on GitHub',
    ],
    // Tinkercad drawings: fit 'contain' so the measurements on the edges survive.
    media: [
      { type: 'image', src: 'media/ut-certificate-2026.jpg', caption: 'Certificate of completion, STEM Academy: Engineering and Computer Science, July 23, 2026', fit: 'contain' },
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
    section: 'leadership',
    // Website-only display fields (the Common App ones follow).
    title: 'Model United Nations',
    subtitle: 'UN Montessori · internal and external committees',
    role: 'Delegate',
    when: 'Grades 9–11',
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
    section: 'community',
    // Website-only display fields (the Common App ones follow).
    title: 'Villatina Children’s Foundation',
    subtitle: 'Medellín',
    role: 'Volunteer tutor',
    when: '4 years',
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
    section: 'leadership',
    // Website-only display fields (the Common App ones follow).
    title: 'MSNN',
    subtitle: 'Colegio Montessori’s student news broadcast',
    role: 'Co-founder and head reporter',
    when: 'Grades 9–11',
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
        src: 'media/newscast-2.mp4',
        poster: 'media/newscast-2-poster.jpg',
        caption: 'Recording an MSNN segment at school',
      },
    ],
  },
  {
    id: 'basketball',
    section: 'leadership',
    // Website-only display fields (the Common App ones follow).
    title: 'Basketball',
    subtitle: 'Colegio Montessori school team and UBK club team',
    role: 'Captain of both teams, 4 years each',
    when: 'Grades 9–11',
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
      'Individually, I was named MVP at the Miami Heat basketball camp and at the Barranquilla International Games. At the Miami Heat camp I also won the Best Teammate Award.',
    ],
    highlights: [
      '5 school championships',
      '2024 state title, 2022 national title',
      'Barranquilla champions twice, 2024 and 2026',
      'Captain of the school team for four years',
      'Captain of the UBK club team for four years',
      'MVP and Best Teammate Award, Miami Heat camp',
      'MVP, Barranquilla International Games',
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
    section: 'engineering',
    // Website-only display fields (the Common App ones follow).
    title: 'VEX Robotics',
    subtitle: 'Colegio Montessori’s VEX Robotics team',
    role: 'Builder and programmer',
    when: 'Grade 10',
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
    section: 'more',
    // Website-only display fields (the Common App ones follow).
    title: 'School band',
    subtitle: 'Colegio Montessori',
    role: 'First chair, trumpet',
    when: 'Grades 9–11',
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
    section: 'community',
    // Website-only display fields (the Common App ones follow).
    subtitle: 'Family farm',
    role: 'Co-owner',
    when: 'Grades 9–11, and long before',
    type: 'Family responsibilities',
    position: 'Co-owner, cattle ranch',
    // Left blank on the form: there is no organization for this one. The
    // website-only title stands in for it as the heading.
    title: 'Family cattle ranch',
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
    year: 'Grades 9–11',
    grades: [9, 10, 11],
    // Won at school and regional conferences; the form takes one level, so the highest.
    level: 'State/Regional',
  },
  {
    id: 'mvp-barranquilla',
    title: 'MVP, Barranquilla International Games (basketball)',
    year: '2026',
    grades: [11],
    level: 'International',
  },
  {
    id: 'state-champions',
    title: 'State Basketball Champions, Colegio Montessori team (2024)',
    year: '2024',
    grades: [9],
    level: 'State/Regional',
  },
  {
    id: 'mvp-miami',
    title: 'MVP and Best Teammate Award, Miami Heat Basketball Camp',
    year: '2024',
    grades: [9],
    level: 'International',
  },
]

// ---------------------------------------------------------------------------
// Engineering projects: the first section of the page.
//
// Every sentence here comes from the activity it points to (activityId), or
// from the captions on its own drawings and certificate. Nothing is added to
// make it sound bigger. `todo` lists what is still missing; it shows only in
// the ?form view, never on the public page.
// ---------------------------------------------------------------------------

export const projects = [
  {
    id: 'vex-launcher',
    activityId: 'robotics',
    title: 'VEX Robotics launcher',
    context: 'Colegio Montessori VEX Robotics team · Grade 10',
    role: 'Builder and programmer',
    result: '4th of 16 teams nationally',
    cover: {
      src: 'media/robotics-team.jpg',
      alt: 'The Colegio Montessori VEX Robotics team behind their robot on the competition field',
      focus: 'center 30%',
    },
    overview:
      'On my school’s VEX Robotics team I was responsible for the robot’s launcher. I built it myself, programmed its firing sequence and trained our driver to use it. We finished 4th of 16 teams nationally.',
    responsibilities: [
      'Built the launcher myself',
      'Programmed its firing sequence',
      'Trained our driver to use it',
      'Kept the robot running during matches',
    ],
    challenges: [
      {
        problem: 'Balls jamming and the drive chain derailing in the middle of matches.',
        solution: 'I diagnosed and repaired both mid-match, so the robot could keep competing.',
      },
    ],
    results: ['4th of 16 teams nationally'],
    related: 'Robotics is also one of my formal courses at school, alongside Advanced Engineering.',
    todo: ['Lessons learned, in your own words', 'The year and name of the national competition'],
  },
  {
    id: 'mars-rover',
    activityId: 'ut-prep',
    title: 'Mars rover',
    context: 'UT Austin Summer STEM Program · Summer 2026',
    role: 'Main engineer',
    result: 'Coded to log temperatures',
    cover: {
      src: 'media/rover-front.png',
      alt: 'Front view of the Mars rover design in Tinkercad, with measurements in millimetres',
      fit: 'contain',
    },
    overview:
      'At the University of Texas at Austin’s STEM Academy in Engineering and Computer Science, I was the main engineer on a Mars rover, which I coded to log temperatures.',
    // Straight from the labels on the Tinkercad drawings.
    specs: [
      { label: 'Design', value: 'Tinkercad, measured in millimetres' },
      { label: 'Controller', value: 'Arduino' },
      { label: 'Drive', value: 'Four motors' },
      { label: 'Power', value: 'Two 9V batteries' },
      { label: 'Task', value: 'Logs temperatures' },
    ],
    responsibilities: ['Main engineer on the rover', 'Coded it to log temperatures'],
    challenges: [],
    results: ['Completed the STEM Academy on July 23, 2026'],
    todo: [
      'Which parts of the design and build were yours, and which were the team’s',
      'How the temperature logging works',
    ],
  },
  {
    id: 'lelantos',
    activityId: 'ut-prep',
    title: 'Lelantos',
    context: 'Software · UT Austin Summer STEM Program · Summer 2026',
    role: 'Built the app',
    result: 'Path logic: 7 steps → 6',
    // No photo exists for this one, so the result itself is the picture.
    figure: { value: '7 → 6', label: 'steps in a connection path' },
    overview:
      'Lelantos is an app that links people to one another through six degrees of separation.',
    responsibilities: ['Built the app', 'Fixed its path logic'],
    challenges: [
      {
        problem: 'Its path logic was finding connections in seven steps.',
        solution: 'I fixed it so it finds them in six.',
      },
    ],
    results: [],
    todo: [
      'How the six-degrees search works',
      'A screenshot, or a link to the code if it can be public',
    ],
  },
]

// ---------------------------------------------------------------------------
// Timeline. Only dates that are already established; where the year is not
// known, the school year stands in (VEX is "Grade 10", 2025–26).
// `href` points at the entry on this page that tells the full story.
// ---------------------------------------------------------------------------

export const timeline = [
  {
    when: '2022',
    items: [{ text: 'National basketball title with the Colegio Montessori team', href: '#basketball' }],
  },
  {
    when: '2023',
    items: [
      { text: 'Co-founded MSNN, the school’s student newscast', href: '#newscast' },
      { text: 'Started the Puerto Boyacá toy drives', href: '#villatina' },
    ],
  },
  {
    when: '2024',
    items: [
      { text: 'State basketball title', href: '#basketball' },
      { text: 'MVP and Best Teammate Award, Miami Heat Basketball Camp', href: '#basketball' },
      { text: 'Barranquilla tournament champions', href: '#basketball' },
    ],
  },
  {
    when: '2025–26',
    note: 'Grade 10',
    items: [{ text: 'VEX Robotics: 4th of 16 teams nationally', href: '#vex-launcher' }],
  },
  {
    when: '2026',
    items: [
      { text: 'UT Austin STEM Academy: Mars rover and Lelantos, completed July 23', href: '#mars-rover' },
      { text: 'Barranquilla champions again, and named tournament MVP', href: '#basketball' },
    ],
  },
  {
    when: 'Grades 9–11',
    note: 'Throughout',
    items: [
      { text: 'Captain of the school and UBK club basketball teams', href: '#basketball' },
      { text: 'Model UN across 10 conferences', href: '#model-un' },
      { text: 'Tutoring five children every week at Villatina', href: '#villatina' },
      { text: 'First chair, trumpet, in the school band', href: '#band' },
    ],
  },
]
