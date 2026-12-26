// Every word, link and fact on the site lives here.
// In headlines, *words between asterisks* are set in dark pink.
// Facts come only from CLAUDE.md section 1. Unknowns stay null: the element that would show them does not render.

export type MenuItemId =
  | 'reformer'
  | 'mat'
  | 'aerial'
  | 'sound'
  | 'redlight'
  | 'cafe'

export type MenuGroupId = 'move' | 'restore' | 'stay'

export interface MenuItem {
  id: MenuItemId
  name: string
  line: string
  /** How the item reads inside a sentence of the planner message */
  inMessage: string
}

export interface MenuGroup {
  id: MenuGroupId
  title: string
  media: {
    kind: 'image' | 'video'
    src: string
    poster?: string
    alt: string
    width: number
    height: number
  }
  items: MenuItem[]
}

const DIRECTIONS =
  'https://www.google.com/maps/search/?api=1&query=Pearl+Pilates+and+Wellness%2C+B9%2F9+Block+B%2C+Rajouri+Garden%2C+New+Delhi+110027'

export const content = {
  isDemo: true,

  name: 'Pearl Pilates & Wellness',
  nameHindi: 'पर्ल पिलेट्स एंड वेलनेस',

  meta: {
    title: 'Pearl Pilates & Wellness, Rajouri Garden',
    description:
      'Reformer and mat Pilates, aerial yoga, recovery and a café, all under one roof in Rajouri Garden.',
  },

  instagram: {
    handle: '@the.pearlpilates',
    url: 'https://www.instagram.com/the.pearlpilates/',
    dm: 'https://ig.me/m/the.pearlpilates',
  },

  phone: { display: '+91 70119 58312', href: 'tel:+917011958312' },

  // Unknown until Magdio confirms. Never guess.
  whatsapp: null as string | null, // digits only, e.g. '917011958312', once confirmed
  email: null as string | null,
  hours: null as string | null,
  prices: null as string | null,
  timetable: null as string | null,
  instructors: null as string | null,
  classSize: null as string | null,
  cafeMenu: null as string | null,
  parking: null as string | null,

  address: {
    lines: ['1st floor, B9/9, Block B', 'Rajouri Garden', 'New Delhi 110027'],
    plusCode: 'J4XG+7F New Delhi, Delhi',
  },
  directionsUrl: DIRECTIONS,
  googleListingUrl: DIRECTIONS,

  // Rating, count and the date it was checked travel together. Set to null to hide the line.
  // Recheck on the day the demo is shown.
  rating: { value: '5.0', count: 8, checked: '27 December 2026' } as
    | { value: string; count: number; checked: string }
    | null,

  nav: {
    classes: 'Classes',
    visit: 'Visit',
    trial: 'Free trial',
  },

  hero: {
    // "Pearl" is set in script
    lineOne: 'A little world',
    lineTwoLead: 'called',
    script: 'Pearl',
    text: 'Reformer and mat Pilates, aerial yoga, recovery and a café, all under one roof in Rajouri Garden.',
    cta: 'Claim your free trial class',
    link: "See what's inside",
    videoAlt: 'A sheer curtain opens onto the studio café and its glowing PEARL sign.',
  },

  words: [
    {
      text: 'Move with *intention.*',
      src: '/media/02-words-movement.webp',
      alt: 'Side-lying leg work on a reformer, the strap pulled long.',
    },
    {
      text: 'Build strength with *grace.*',
      src: '/media/03-words-strength.webp',
      alt: 'A seated side stretch, one arm reaching over towards the bar.',
    },
    {
      text: 'Restore your *balance.*',
      src: '/media/04-words-restore.webp',
      alt: 'A cream strap and a folded towel resting on a green mat.',
    },
  ],

  room: {
    title: 'Gold by day, *pink by night.*',
    text: 'Soft light, tall mirrors and a row of reformers. The same room, two moods.',
    dayAlt: 'The studio in daylight, a row of reformers facing tall glowing mirrors.',
    eveningAlt: 'The same studio at night, washed in pink light, with balloons beside the reformers.',
    dayLabel: 'By day',
    eveningLabel: 'By night',
  },

  menu: {
    title: "What's *inside*",
    text: 'Move, restore, then stay a while.',
    ask: 'Ask about this',
    groups: [
      {
        id: 'move',
        title: 'Move',
        media: {
          kind: 'image',
          src: '/media/07-classes-move.webp',
          alt: 'A woman on a reformer seen from behind, facing a tall mirror with a pink glowing rim.',
          width: 720,
          height: 1280,
        },
        items: [
          {
            id: 'reformer',
            name: 'Reformer Pilates',
            line: 'Spring-resistance work on the reformer, slow and controlled.',
            inMessage: 'reformer Pilates',
          },
          {
            id: 'mat',
            name: 'Mat Pilates',
            line: 'The same principles on the floor, using your own body weight.',
            inMessage: 'mat Pilates',
          },
          {
            id: 'aerial',
            name: 'Aerial yoga',
            line: 'Yoga poses and stretches supported by a fabric hammock.',
            inMessage: 'aerial yoga',
          },
        ],
      },
      {
        id: 'restore',
        title: 'Restore',
        media: {
          kind: 'video',
          src: '/media/08-classes-restore.mp4',
          poster: '/media/08-classes-restore.webp',
          alt: 'Soft steam drifting past a wooden bench in a dim steam room.',
          width: 720,
          height: 1280,
        },
        items: [
          {
            id: 'sound',
            name: 'Sound healing',
            line: 'Lie down, close your eyes and listen.',
            inMessage: 'sound healing',
          },
          {
            id: 'redlight',
            name: 'Red light and steam therapy',
            line: 'Quiet, warm time for yourself.',
            inMessage: 'red light and steam therapy',
          },
        ],
      },
      {
        id: 'stay',
        title: 'Stay',
        media: {
          kind: 'image',
          src: '/media/09-classes-stay.webp',
          alt: 'Café tables by a bright window under a small chandelier.',
          width: 720,
          height: 1280,
        },
        items: [
          {
            id: 'cafe',
            name: 'The Pearl Café',
            line: "Sit down, order something, and don't rush off.",
            inMessage: 'The Pearl Café',
          },
        ],
      },
    ] as MenuGroup[],
  },

  cafe: {
    title: 'Matcha & *mats.*',
    text: 'The Pearl Café sits right beside the studio, so class can end at a table.',
    alt: 'The café in the evening: a chandelier, a wooden table for two and the lit PEARL sign behind the counter.',
  },

  invitation: {
    prompt: 'Open your invitation',
    script: 'Claim your',
    title: 'First free trial class',
    steps: ['Follow @the.pearlpilates', 'Send us the word PEARL'],
    cta: 'Message us on Instagram',
    after: 'or plan your visit below',
  },

  planner: {
    title: 'Plan your *visit*',
    text: "Pick what you'd like to try. We'll write the message, you send it.",
    qTry: 'What would you like to try?',
    qTryHint: 'Choose as many as you like.',
    qWhen: 'When suits you?',
    qExperience: 'Have you done Pilates before?',
    qName: 'Your name',
    optional: 'optional',
    namePlaceholder: 'Riya',
    when: [
      { id: 'morning', label: 'Weekday morning', phrase: 'Weekday mornings suit me best' },
      { id: 'evening', label: 'Weekday evening', phrase: 'Weekday evenings suit me best' },
      { id: 'weekend', label: 'Weekend', phrase: 'Weekends suit me best' },
    ],
    experience: [
      { id: 'first', label: 'First time', phrase: "it's my first time" },
      { id: 'few', label: 'A few classes', phrase: "I've done a few classes before" },
      { id: 'regular', label: 'Regularly', phrase: 'I do Pilates regularly' },
    ],
    previewLabel: 'Your message',
    button: 'Copy message and open Instagram',
    buttonWhatsapp: 'Send on WhatsApp',
    copied: 'Copied. Paste it in the chat.',
    copyFailed: 'Your message is selected. Copy it, then paste it in the chat.',
    call: 'Prefer to talk? Call',
    note: 'Nothing is saved or sent from this page.',
  },

  wall: {
    title: "There's a wall for *your name.*",
    text: 'Friends and first visitors signed The Pearl Wall when the studio opened.',
    wallAlt: 'The Pearl Wall, covered in handwritten notes from visitors, with pink balloons at one corner.',
    shelfAlt: 'A lit shelf of pink Pilates balls, rings and rolled mats under a balloon arch.',
  },

  visit: {
    title: 'Come and see us',
    directions: 'Get directions',
    call: 'Call the studio',
    message: 'Message us on Instagram',
    ratingLine: (r: { value: string; count: number }) => `${r.value} on Google, from ${r.count} reviews`,
    hoursLabel: 'Hours',
    emailLabel: 'Email',
    mirrorAlt: 'An ornate gold oval mirror above a carved stone basin.',
  },

  footer: {
    instagram: 'Instagram',
    demoNotice: 'Design concept by Magdio. Not yet the official website of Pearl Pilates & Wellness.',
  },

  bookBar: 'Free trial class',
}

export type Content = typeof content
