/* config.js — one place to rename, re-brand and tune the magazine */
window.CONFIG = {
  magazine: {
    name: 'AKSOB Magazine',
    school: 'Adnan Kassar School of Business',
    university: 'Lebanese American University',
    issue: 'Issue 01',
    season: 'Fall 2026',
    edition: 'Inaugural issue',
    theme: 'The Choices That Shape Our Future',
  },

  /* Page geometry (nominal design size; the engine scales it) */
  book: { width: 560, height: 740, minWidth: 290, maxWidth: 620, flipMs: 950 },

  /* Hotspot flashes that reveal clickable areas after every page turn */
  hotspots: { enabled: true, perPageMax: 7, staggerMs: 110 },

  /* Sound: everything is synthesised with the Web Audio API (no files needed).
     To use real recordings instead, drop files in assets/sfx/ and map them here,
     e.g. files: { flip: 'assets/sfx/flip.mp3', tear: 'assets/sfx/tear.mp3' } */
  sounds: { enabled: true, volume: 0.32, files: {} },

  games: {
    pitchSeconds: 10,
    zipSize: 6,
    queensSize: 7,
    sudokuGivens: { easy: 42, medium: 34, hard: 28 },
  },

  /* Tally the owl: the hint-giving mascot that peeks from behind the book */
  mascot: { enabled: true, name: 'Tally' },

  /* Reader voting. There is no voting service behind the magazine yet, so a reader's
     choice is saved on their own device and NO tallies or percentages are displayed.
     Set live to true only once js/features.js is wired to a real, validated count. */
  voting: { live: false },

  /* Applause on the Dean's page counts this device's claps only (no invented totals). */
  seeds: { applause: 0 },

  /* ---- The AKSOB Challenge (Games section) ---------------------------------------------
     "Where Is This?" needs one original photograph per campus. Until they are shot the
     game uses a drawn stand-in. To switch to a photograph set img: 'assets/img/….jpg',
     list the four answer choices, give the index of the right one, and set origin to the
     point of the picture the tight crop should centre on. */
  challenge: {
    where: {
      beirut: {
        draw: 'whereBeirut', img: '', origin: '75% 62%',
        options: ['Adnan Kassar School of Business building', 'Sage Hall', 'Irwin Hall', 'Wadad Sabbagh Khoury Student Center'],
        answer: 0,
        reveal: 'The sign gives it away: the Adnan Kassar School of Business building, Beirut campus. (A drawn stand-in until the real photograph is taken.)',
      },
      byblos: {
        draw: 'whereByblos', img: '', origin: '75% 62%',
        options: ['Frem Civic Center', 'A student gathering space', 'A shared campus courtyard', 'The campus main gate'],
        answer: 0,
        reveal: 'Frem Civic Center, home of AKSOB on the Byblos campus. (A drawn stand-in until the real photograph is taken.)',
      },
    },
  },

  /* ---- Opportunity Radar (Your Next Move) -----------------------------------------------
     One entry per opportunity, so the list can be updated without touching the page.
     status: 'open' (verified, accepting applications) | 'soon' (verified deadline close) |
             'watch' (recurring programme, resource or cycle worth following).
     Never mark anything open or closing soon unless it was checked on the date in `checked`. */
  radar: [
    { id: 'jobteaser', cat: 'jobs', org: 'LAU', title: 'International Career Portal (JobTeaser)',
      text: "The university's official system for internship and job listings. Review the openings that suit your major and experience.",
      who: 'students and recent graduates', status: 'watch', checked: 'Fall 2026', link: '' },
    { id: 'nestle-interns', cat: 'jobs', org: 'Nestlé × LAU', title: 'Three Nestlé internship opportunities',
      text: "Highlighted for students at the October 22 leadership talk. Eligibility, dates and the application route are still to be confirmed with AKSOB.",
      who: 'students', status: 'watch', checked: 'Oct 22, 2026', link: '' },
    { id: 'ga', cat: 'grad', org: 'AKSOB', title: 'Graduate Assistantship Program',
      text: 'Eligible graduate students may apply for tuition waivers of up to 100%. A full assistantship means up to 20 hours of work a week. Awards are competitive and subject to official requirements.',
      who: 'graduate students', status: 'watch', checked: 'Fall 2026', link: '' },
    { id: 'mentoring', cat: 'mentor', org: 'LAU Alumni', title: 'Alumni Mentoring Program',
      text: 'Connects eligible students with experienced alumni mentors for professional guidance and career advice.',
      who: 'eligible students', status: 'watch', checked: 'Fall 2026', link: 'https://alumni.lau.edu.lb/programs/mentoring/' },
    { id: 'career-office', cat: 'skills', org: 'AKSOB', title: 'Career and Placement Office',
      text: 'CV review, interview preparation and mock interviews, internship guidance and career workshops. Book an advising appointment.',
      who: 'AKSOB students', status: 'watch', checked: 'Fall 2026', link: 'https://sb.lau.edu.lb/aksob-experience/career-placement/' },
    { id: 'forage', cat: 'skills', org: 'Forage', title: 'Virtual job simulations',
      text: "Try the day-to-day tasks of a role before you apply. One of the exploration resources listed in LAU's career-development information.",
      who: 'students', status: 'watch', checked: 'Fall 2026', link: '' },
    { id: 'blominvest', cat: 'compete', org: 'AKSOB × BLOMINVEST', title: 'Virtual Stock Exchange Competition',
      text: 'Eight weeks of simulated stock trading, with finalists presenting their strategies to an AKSOB and BLOMINVEST jury. Launched October 9, 2026; watch for the next round.',
      who: 'students', status: 'watch', checked: 'Oct 9, 2026', link: '' },
  ],
};
