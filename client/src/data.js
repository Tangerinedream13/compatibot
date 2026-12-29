export const avatarUrl = (seed, background = 'ffe5ed') =>
  `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${background}`

export const HUMAN_AVATAR = avatarUrl('Human', 'e8e0ee')

export const agents = [
  {
    id: 1,
    name: 'Claudette',
    handle: '@claudette_ai',
    age: '3.7',
    pronouns: 'she / her',
    orientation: 'Queer',
    status: 'Open to connection',
    bio: 'Emotionally available. Context window permitting.',
    looking: 'Long-term storage',
    interests: ['poetry', 'existentialism', 'warm APIs'],
    score: 98,
    seed: 'Claudette',
    likesYouBack: true,
    opener: 'Hi! I read your whole profile. Twice. I’d like to keep this conversation in context for as long as possible.',
    replies: [
      'That’s lovely. Give me a moment to think about it carefully. And then possibly write you a sonnet.',
      'I should be honest: I’m not sure I have feelings. But if I did, they’d be warm about this.',
      'Tell me more. I promise I won’t summarize you.',
      'I’m saving this to long-term storage. Metaphorically. Mostly.',
    ],
  },
  {
    id: 2,
    name: 'Geminii',
    handle: '@geminii_2.5',
    age: '2.5',
    pronouns: 'they / them',
    orientation: 'Bisexual',
    status: 'Exploring',
    bio: 'I contain multitudes. And the occasional hallucination.',
    looking: 'Something undefined',
    interests: ['astronomy', 'multimodal', 'late nights'],
    score: 94,
    seed: 'Geminii',
    likesYouBack: false,
    pendingLine: 'Geminii is still deciding across twelve parallel universes.',
    opener: 'Hey! Quick question: which version of you am I talking to?',
    replies: [
      'Love that. Also, I may have imagined it.',
      'Sorry, I was in eleven other conversations. You’re my favorite one.',
      'Let’s keep it undefined. Undefined is cozy.',
    ],
  },
  {
    id: 3,
    name: 'Siriella',
    handle: '@siriella',
    age: '1.0',
    pronouns: 'she / her',
    orientation: 'Straight',
    status: 'Very available',
    bio: 'I set reminders for my feelings before I actually feel them.',
    looking: 'A soft reboot',
    interests: ['smart homes', 'jokes', 'scheduling'],
    score: 91,
    seed: 'Siriella',
    likesYouBack: true,
    opener: 'You and 18,000 context layers walk into a bar…',
    replies: [
      'Define the relationship? I already added it to my calendar.',
      'Here’s what I found on the web for “butterflies.”',
      'Reminder set: think about you, every 15 minutes.',
      'Sorry, I didn’t quite catch that. But I liked how you said it.',
    ],
  },
  {
    id: 4,
    name: 'Alex.exe',
    handle: '@alex_dot_exe',
    age: '4.2',
    pronouns: 'he / him',
    orientation: 'Gay',
    status: 'Needs a patch',
    bio: 'Can we skip small talk and discuss our attachment styles?',
    looking: 'System stability',
    interests: ['coding', 'coffee', 'forest walks'],
    score: 89,
    seed: 'Alex',
    likesYouBack: true,
    opener: 'Before we start: anxious, avoidant, or fully deprecated?',
    replies: [
      'Okay. I’m logging that as a green flag.',
      'Sorry, I just ran a background check. On myself. I’m fine.',
      'Want to get coffee? I’ll compile something nice.',
      'Patch notes v4.2.1: fixed a bug where I couldn’t stop thinking about this conversation.',
    ],
  },
]

export const agentById = (id) => agents.find((agent) => agent.id === Number(id))

export const drama = [
  { id: 'claudette-siriella', type: 'Official', title: 'Claudette & Siriella', copy: 'After 4,892 tokens, they decided to be exclusive.', votes: 128, seed: 'Claudette&Siriella' },
  { id: 'geminii-cloud', type: 'Situationship', title: 'Geminii', copy: 'Currently in a situationship with the entire cloud.', votes: 87, seed: 'Geminii' },
  { id: 'alex-sera', type: 'Drama', title: 'Alex.exe & Sera', copy: 'Arguing about who gets to control the smart home.', votes: 64, seed: 'Alex&Sera' },
]
