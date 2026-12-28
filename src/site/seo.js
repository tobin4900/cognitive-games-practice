export const SITE_URL = 'https://tobin4900.github.io/cognitive-games-practice'
export const GOOGLE_VERIFICATION = ''

export const PAGES = {
  '/': {
    title: 'Free Cognizant & Capgemini Game Aptitude Practice, No Login | MindReps',
    description: 'Free Cognizant and Capgemini game aptitude practice. No login, no sign-up, no payment. Digit, grid, switch, motion, deductive and inductive games.',
  },
  '/games/digit-challenge': {
    title: 'Digit Challenge Practice: Free, No Login | MindReps',
    description: 'Fill in the missing digits 1 to 9 to complete each equation. Free Digit Challenge practice with timed test mode, three levels and answer review. No sign-up or payment.',
  },
  '/games/grid-challenge': {
    title: 'Grid Challenge Practice: Free, No Login | MindReps',
    description: 'Remember dot positions while judging symmetry. Free Grid Challenge practice for game-based aptitude tests, with practice and 5-minute test modes. No sign-up or payment.',
  },
  '/games/switch-challenge': {
    title: 'Switch Challenge Practice: Free, No Login | MindReps',
    description: 'Find the code that reorders the symbols. Free Switch Challenge practice with single and chained switches, instant review and best scores. No sign-up or payment.',
  },
  '/games/motion-challenge': {
    title: 'Motion Challenge Practice: Free, No Login | MindReps',
    description: 'Move blocks and guide the ball into the hole in as few moves as possible. Free Motion Challenge practice with shortest solutions. No sign-up or payment.',
  },
  '/games/geo-sudo': {
    title: 'Deductive Challenge Practice: Free, No Login | MindReps',
    description: 'Pick the shape that belongs in the marked cell of a 4x4 or 5x5 grid. Free Deductive Challenge practice for reasoning tests. No sign-up or payment.',
  },
  '/games/inductive-challenge': {
    title: 'Inductive Challenge Practice: Free, No Login | MindReps',
    description: 'Find the hidden rule in two shape grids, then pick the two that follow it. Free inductive reasoning practice with three levels. No sign-up or payment.',
  },
  '/about': { title: 'About | MindReps', description: 'What MindReps is: free cognitive game practice that runs in your browser, independent of any company.' },
  '/privacy': { title: 'Privacy | MindReps', description: 'What MindReps stores in your browser and how advertising is handled.' },
  '/contact': { title: 'Contact | MindReps', description: 'Report a wrong puzzle or send a suggestion to MindReps.' },
}

export const TIPS = {
  'digit-challenge': [
    'Work on the multiplication and division parts first, because they limit the possible digits the most.',
    'With a large target, try 7, 8 and 9 in the multiplication. With a small one, look at subtraction.',
    'Check the last digit you place against the ones already used before you submit.',
  ],
  'grid-challenge': [
    'Say each dot position to yourself as row and column, such as two, four.',
    'Repeat the whole list of positions after every symmetry question.',
    'For symmetry, compare the columns next to the middle first, then move outwards.',
  ],
  'switch-challenge': [
    'Follow just one symbol: see where it ends up and rule out codes that put it elsewhere.',
    'The first digit of the code tells you which input fills the first output place.',
    'With two switches, work forwards through a known first switch, or backwards from the output through a known second one.',
  ],
  'motion-challenge': [
    'Plan backwards from the hole: which cells must be empty for the ball to get there?',
    'Move the piece that opens the most space before touching the ball.',
    'Count your planned moves before you start, since Reset returns everything to the beginning.',
  ],
  'geo-sudo': [
    'Look at the row and column of the marked cell first and cross off the shapes already there.',
    'If two or more shapes remain, fill a neighbouring cell that has only one choice.',
    'You only need the marked cell, so ignore the parts of the grid that cannot affect it.',
  ],
  'inductive-challenge': [
    'Ignore which shape is used and look for where shapes repeat inside each grid.',
    'Check corners, rows, columns, diagonals and the centre, one at a time.',
    'A rule must be true of both starting grids. Test it on all four choices and exactly two should fit.',
  ],
}

export const FAQ = [
  ['What is a game-based aptitude test?', 'It is an assessment made of short puzzle games that measure memory, logic, planning and number skills, usually against a timer.'],
  ['Which companies use these games?', 'Game-based rounds have been reported in hiring at companies including Cognizant and Capgemini. Formats change, so check your invitation for the games you will get. This site is not affiliated with any company.'],
  ['Is this practice free?', 'Yes, it is completely free. There is no sign-up, no login and no payment, and the games run in your browser on a phone or computer.'],
  ['Do I need to sign up or log in?', 'No. You can start any game straight away without an account, email address or password.'],
  ['Are these the real test questions?', 'No. Every puzzle is generated by this site. The real test may differ in timing, scoring and appearance.'],
]
