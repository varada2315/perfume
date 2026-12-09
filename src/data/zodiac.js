export const PRICES = {
  '30 ml': 1499,
  '50 ml': 2299,
};

export function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const SKY_MOODS = {
  dawn: {
    id: 'dawn',
    label: 'Dawn Sky',
    overlay:
      'radial-gradient(circle at 20% 14%, rgba(255, 224, 194, 0.55) 0%, rgba(246, 211, 232, 0.25) 45%, transparent 78%)',
    storyLine: 'You arrived at dawn, when the first stars melt into peach.',
  },
  day: {
    id: 'day',
    label: 'Day Sky',
    overlay:
      'radial-gradient(circle at 82% 14%, rgba(255, 245, 204, 0.55) 0%, rgba(208, 231, 245, 0.25) 45%, transparent 78%)',
    storyLine: 'You arrived by day, when golden light dances through soft clouds.',
  },
  dusk: {
    id: 'dusk',
    label: 'Dusk Sky',
    overlay:
      'radial-gradient(circle at 50% 10%, rgba(242, 184, 128, 0.5) 0%, rgba(169, 120, 204, 0.28) 48%, transparent 80%)',
    storyLine: 'You arrived at dusk, when the sky turns to honey.',
  },
  night: {
    id: 'night',
    label: 'Night Sky',
    overlay:
      'radial-gradient(circle at 75% 12%, rgba(91, 63, 184, 0.34) 0%, rgba(30, 16, 82, 0.22) 45%, transparent 78%)',
    storyLine: 'You arrived by night, when the velvet sky whispers secrets.',
  },
};

export const ZODIAC_SIGNS = [
  {
    id: 'aries',
    name: 'Aries',
    symbol: '♈',
    dates: 'Mar 21 – Apr 19',
    startMonth: 3,
    startDay: 21,
    endMonth: 4,
    endDay: 19,
    element: 'Fire',
    planet: 'Mars',
    perfume: 'Ember Charm',
    notes: ['Pink pepper', 'Red apple', 'Amber'],
    pyramid: {
      top: 'Crushed pink pepper & sunlit red apple',
      heart: 'Wild hibiscus & warm cedar blossom',
      base: 'Glowing golden amber & soft skin musk',
    },
    auraWord: 'Sparkling',
    auraPhrase: 'Bold · Warm · Bright',
    auraColors: ['#F28B7D', '#FFCE73', '#E8B94A'],
    aura: {
      word: 'Sparkling',
      traits: [
        { name: 'Bold', line: 'You step first into every bright new story.' },
        { name: 'Warm', line: 'Your laughter feels like a cozy hearth fire.' },
        { name: 'Bright', line: 'You wake up sleepy rooms with effortless spark.' },
      ],
      colors: [
        { name: 'Ember Coral', hex: '#F28B7D', meaning: 'Sparks joyful courage and fresh starts.' },
        { name: 'Sunlit Butter', hex: '#FFCE73', meaning: 'Carries playful warmth wherever you wander.' },
        { name: 'Lantern Gold', hex: '#E8B94A', meaning: 'Lights the trail ahead like a lucky star.' },
      ],
    },
    oils: [
      {
        name: 'Pink pepper',
        tier: 'top',
        origin: 'Réunion Island',
        feel: 'Lively rosy spice with a bright twinkle.',
        scentTag: 'Rosy & zesty',
        icon: '/images/oil-pink-pepper.webp',
      },
      {
        name: 'Red apple',
        tier: 'heart',
        origin: 'Himachal Orchards',
        feel: 'Crisp, sun-blushed orchard sweetness.',
        scentTag: 'Juicy & crisp',
        icon: '/images/oil-red-apple.webp',
      },
      {
        name: 'Amber',
        tier: 'base',
        origin: 'Baltic Coast',
        feel: 'Golden resin glow that hugs the skin.',
        scentTag: 'Warm & glowing',
        icon: '/images/oil-amber.webp',
      },
    ],
    effects: [
      { note: 'Pink pepper', effect: 'Wakes your bright morning spark.' },
      { note: 'Red apple', effect: 'Lifts your mood with crisp joy.' },
      { note: 'Amber', effect: 'Wraps your courage in golden warmth.' },
    ],
    wear: { when: 'Bright mornings', mood: 'Brave & lively', moment: 'First adventures' },
    longevity: '6-8 hours',
    longevityPct: 82,
    sillage: 'Radiant',
    sillagePct: 80,
    cardGradient: 'linear-gradient(150deg, #FDE2DA 0%, #FFEDB3 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #FCE0D6 0%, #FFEBC1 52%, #F9D4C4 100%)',
    darkCardText: false,
    accentHex: '#C95A49',
    blurb: 'A bright spark of crisp orchard apple and glowing amber made for brave hearts.',
    storyBase:
      'Once upon a time, {subject} caught the very first spark of spring inside a lantern of clouds. Everywhere {pronoun} wandered, sleepy skies blushed coral and brave adventures bloomed.',
    storyThird: 'That warm little flame still glows softly whenever {pronoun} enters a room.',
    signImage: '/images/sign-aries.webp',
    bottleImage: '/images/bottle-aries.webp',
    heroBottleImage: '/images/bottle-hero-aries.webp',
    auraOrbImage: '/images/aura-orb-aries.webp',
    figureImage: '/images/figure-aries.webp',
    constellation: {
      stars: [
        { x: 18, y: 24 },
        { x: 46, y: 34 },
        { x: 70, y: 48 },
        { x: 82, y: 66 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
      ],
    },
  },
  {
    id: 'taurus',
    name: 'Taurus',
    symbol: '♉',
    dates: 'Apr 20 – May 20',
    startMonth: 4,
    startDay: 20,
    endMonth: 5,
    endDay: 20,
    element: 'Earth',
    planet: 'Venus',
    perfume: 'Velvet Meadow',
    notes: ['Rose', 'Peony', 'Sandalwood'],
    pyramid: {
      top: 'Dewy blush peony & green garden leaf',
      heart: 'Velvet Damask rose & creamy magnolia',
      base: 'Warm Mysore sandalwood & soft benzoin',
    },
    auraWord: 'Velvet',
    auraPhrase: 'Lush · Calm · Grounded',
    auraColors: ['#A9C7AF', '#F6D3E8', '#D8A48F'],
    aura: {
      word: 'Velvet',
      traits: [
        { name: 'Lush', line: 'You notice every soft petal and sweet detail.' },
        { name: 'Calm', line: 'Your steady presence slows down busy days.' },
        { name: 'Grounded', line: 'People feel safe the moment they sit beside you.' },
      ],
      colors: [
        { name: 'Meadow Sage', hex: '#A9C7AF', meaning: 'Brings quiet earthiness and gentle ease.' },
        { name: 'Petal Blush', hex: '#F6D3E8', meaning: 'Softens the heart with romantic warmth.' },
        { name: 'Rosewood Clay', hex: '#D8A48F', meaning: 'Anchors your day in cozy comfort.' },
      ],
    },
    oils: [
      {
        name: 'Rose',
        tier: 'top',
        origin: 'Kannauj, India',
        feel: 'Dewy velvet petals picked at sunrise.',
        scentTag: 'Soft & floral',
        icon: '/images/oil-rose.webp',
      },
      {
        name: 'Peony',
        tier: 'heart',
        origin: 'Loire Valley, France',
        feel: 'Airy pink blooms bursting with springtime.',
        scentTag: 'Dewy & rosy',
        icon: '/images/oil-peony.webp',
      },
      {
        name: 'Sandalwood',
        tier: 'base',
        origin: 'Mysore, India',
        feel: 'Creamy sacred wood that lingers gently.',
        scentTag: 'Creamy & woody',
        icon: '/images/oil-sandalwood.webp',
      },
    ],
    effects: [
      { note: 'Rose', effect: 'Softens your heart like morning dew.' },
      { note: 'Peony', effect: 'Surrounds you in gentle spring bloom.' },
      { note: 'Sandalwood', effect: 'Grounds your spirit in velvet calm.' },
    ],
    wear: { when: 'Slow afternoons', mood: 'Soft & steady', moment: 'Garden tea dates' },
    longevity: '7-9 hours',
    longevityPct: 88,
    sillage: 'Moderate',
    sillagePct: 70,
    cardGradient: 'linear-gradient(150deg, #DCEAD9 0%, #F6D3E8 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #D9EAD8 0%, #F5DCEB 55%, #EBD6E3 100%)',
    darkCardText: false,
    accentHex: '#638A6E',
    blurb: 'Soft rose petals and creamy sandalwood woven like a quiet meadow at twilight.',
    storyBase:
      'Once upon a time, {subject} planted a secret garden high upon a drifting cloud. Roses leaned in to listen, and the breeze turned slow and sweet as velvet.',
    storyThird: 'With gentle grace, {pronoun} turns ordinary moments into something worth lingering over.',
    signImage: '/images/sign-taurus.webp',
    bottleImage: '/images/bottle-taurus.webp',
    heroBottleImage: '/images/bottle-hero-taurus.webp',
    auraOrbImage: '/images/aura-orb-taurus.webp',
    figureImage: '/images/figure-taurus.webp',
    constellation: {
      stars: [
        { x: 16, y: 22 },
        { x: 36, y: 42 },
        { x: 52, y: 50 },
        { x: 74, y: 36 },
        { x: 86, y: 24 },
        { x: 48, y: 74 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [2, 5],
      ],
    },
  },
  {
    id: 'gemini',
    name: 'Gemini',
    symbol: '♊',
    dates: 'May 21 – Jun 20',
    startMonth: 5,
    startDay: 21,
    endMonth: 6,
    endDay: 20,
    element: 'Air',
    planet: 'Mercury',
    perfume: 'Whisper Twins',
    notes: ['Lemon', 'White tea', 'Musk'],
    pyramid: {
      top: 'Sparkling Amalfi lemon & bergamot zest',
      heart: 'Silver-needle white tea & airy freesia',
      base: 'Cloud-soft white musk & pale blond woods',
    },
    auraWord: 'Breezy',
    auraPhrase: 'Witty · Airy · Curious',
    auraColors: ['#FFEDB3', '#A6D3EE', '#E8B94A'],
    aura: {
      word: 'Breezy',
      traits: [
        { name: 'Witty', line: 'Every chat with you sparkles with clever joy.' },
        { name: 'Airy', line: 'You drift lightly through change like cloud-wind.' },
        { name: 'Curious', line: 'You collect little wonders everywhere you go.' },
      ],
      colors: [
        { name: 'Lemon Cloud', hex: '#FFEDB3', meaning: 'Sparks bright ideas and sunny laughter.' },
        { name: 'Breeze Blue', hex: '#A6D3EE', meaning: 'Keeps your thoughts light, clear, and free.' },
        { name: 'Lantern Spark', hex: '#E8B94A', meaning: 'Adds a playful twinkle to every story.' },
      ],
    },
    oils: [
      {
        name: 'Lemon',
        tier: 'top',
        origin: 'Amalfi Coast, Italy',
        feel: 'Sun-kissed citrus zest that dances in air.',
        scentTag: 'Crisp & sunny',
        icon: '/images/oil-lemon.webp',
      },
      {
        name: 'White tea',
        tier: 'heart',
        origin: 'Fujian Highlands',
        feel: 'Delicate silver buds steeped in morning mist.',
        scentTag: 'Airy & clean',
        icon: '/images/oil-white-tea.webp',
      },
      {
        name: 'Musk',
        tier: 'base',
        origin: 'Botanical Ambrette',
        feel: 'Feather-light cloud softness close to skin.',
        scentTag: 'Silky & light',
        icon: '/images/oil-musk.webp',
      },
    ],
    effects: [
      { note: 'Lemon', effect: 'Sparks your bright, curious mind.' },
      { note: 'White tea', effect: 'Clears the air like a fresh breeze.' },
      { note: 'Musk', effect: 'Leaves a whisper-soft trail behind you.' },
    ],
    wear: { when: 'Sunlit mornings', mood: 'Light & playful', moment: 'Coffee with friends' },
    longevity: '6-8 hours',
    longevityPct: 76,
    sillage: 'Airy & Soft',
    sillagePct: 62,
    cardGradient: 'linear-gradient(150deg, #FFEDB3 0%, #D0E7F5 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #FFF0BE 0%, #D6ECFA 55%, #E7E6FB 100%)',
    darkCardText: false,
    accentHex: '#4A7FA8',
    blurb: 'Crisp sunlit lemon and airy white tea that dance like two giggling constellations.',
    storyBase:
      'Once upon a time, {subject} traded secrets with twin stars playing hide-and-seek across the clouds. Every laugh became a paper lantern floating into the morning breeze.',
    storyThird: 'Curiosity follows {pronoun} like silver stardust wherever new stories begin.',
    signImage: '/images/sign-gemini.webp',
    bottleImage: '/images/bottle-gemini.webp',
    heroBottleImage: '/images/bottle-hero-gemini.webp',
    auraOrbImage: '/images/aura-orb-gemini.webp',
    figureImage: '/images/figure-gemini.webp',
    constellation: {
      stars: [
        { x: 26, y: 20 },
        { x: 68, y: 22 },
        { x: 32, y: 48 },
        { x: 64, y: 50 },
        { x: 24, y: 76 },
        { x: 74, y: 78 },
      ],
      lines: [
        [0, 1],
        [0, 2],
        [2, 4],
        [1, 3],
        [3, 5],
        [2, 3],
      ],
    },
  },
  {
    id: 'cancer',
    name: 'Cancer',
    symbol: '♋',
    dates: 'Jun 21 – Jul 22',
    startMonth: 6,
    startDay: 21,
    endMonth: 7,
    endDay: 22,
    element: 'Water',
    planet: 'Moon',
    perfume: 'Moon Pearl',
    notes: ['Jasmine', 'Sea salt', 'Vanilla'],
    pyramid: {
      top: 'Night-blooming star jasmine & white lotus',
      heart: 'Cool ocean mist & delicate sea salt',
      base: 'Whipped Madagascar vanilla & soft cashmere',
    },
    auraWord: 'Luminous',
    auraPhrase: 'Tender · Moonlit · Cozy',
    auraColors: ['#B6D8F0', '#D9CEF5', '#FFF6EF'],
    aura: {
      word: 'Luminous',
      traits: [
        { name: 'Tender', line: 'You love deeply, softly, and without noise.' },
        { name: 'Moonlit', line: 'Your intuition glows brightest in quiet hours.' },
        { name: 'Cozy', line: 'Wherever you sit suddenly feels like home.' },
      ],
      colors: [
        { name: 'Pearl Blue', hex: '#B6D8F0', meaning: 'Calms rushing tides into gentle silver water.' },
        { name: 'Moon Lilac', hex: '#D9CEF5', meaning: 'Protects your sweetest dreams and soft heart.' },
        { name: 'Cream Glow', hex: '#FFF6EF', meaning: 'Wraps every evening in warm candlelit comfort.' },
      ],
    },
    oils: [
      {
        name: 'Jasmine',
        tier: 'top',
        origin: 'Grasse, France',
        feel: 'Soft, night-blooming sweetness under moonlight.',
        scentTag: 'Dreamy floral',
        icon: '/images/oil-jasmine.webp',
      },
      {
        name: 'Sea salt',
        tier: 'heart',
        origin: 'Mediterranean Sea',
        feel: 'Cool mineral breeze off calm twilight waves.',
        scentTag: 'Fresh & mineral',
        icon: '/images/oil-sea-salt.webp',
      },
      {
        name: 'Vanilla',
        tier: 'base',
        origin: 'Madagascar',
        feel: 'Creamy, comforting sweetness like a warm hug.',
        scentTag: 'Warm & creamy',
        icon: '/images/oil-vanilla.webp',
      },
    ],
    effects: [
      { note: 'Jasmine', effect: 'Opens your heart to quiet wonder.' },
      { note: 'Sea salt', effect: 'Calms your waves into silver stillness.' },
      { note: 'Vanilla', effect: 'Wraps you in soft, cozy warmth.' },
    ],
    wear: { when: 'Quiet evenings', mood: 'Calm & cozy', moment: 'Dusk walks' },
    longevity: '6-8 hours',
    longevityPct: 84,
    sillage: 'Moderate',
    sillagePct: 72,
    cardGradient: 'linear-gradient(150deg, #D0E7F5 0%, #E4DCF6 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #D3E9F8 0%, #E5DEF8 55%, #EFE4F7 100%)',
    darkCardText: false,
    accentHex: '#5B4FA8',
    blurb: 'Moonlit jasmine, gentle sea salt, and warm vanilla cradled inside a silver tide.',
    storyBase:
      'Once upon a time, {subject} found a glowing pearl left behind by the crescent moon. Held close to the heart, it sang softly of home, warm tea, and calm silver waves.',
    storyThird: 'Everyone who meets {pronoun} feels wrapped in the gentlest kind of magic.',
    signImage: '/images/sign-cancer.webp',
    bottleImage: '/images/bottle-cancer.webp',
    heroBottleImage: '/images/bottle-hero-cancer.webp',
    auraOrbImage: '/images/aura-orb-cancer.webp',
    figureImage: '/images/figure-cancer.webp',
    constellation: {
      stars: [
        { x: 48, y: 20 },
        { x: 50, y: 46 },
        { x: 26, y: 74 },
        { x: 76, y: 68 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [1, 3],
      ],
    },
  },
  {
    id: 'leo',
    name: 'Leo',
    symbol: '♌',
    dates: 'Jul 23 – Aug 22',
    startMonth: 7,
    startDay: 23,
    endMonth: 8,
    endDay: 22,
    element: 'Fire',
    planet: 'Sun',
    perfume: 'Golden Crown',
    notes: ['Mandarin', 'Saffron', 'Honey'],
    pyramid: {
      top: 'Sun-ripened mandarin & sparkling neroli',
      heart: 'Golden saffron threads & orange blossom',
      base: 'Wildflower honey & warm vanilla amber',
    },
    auraWord: 'Radiant',
    auraPhrase: 'Golden · Brave · Sunny',
    auraColors: ['#FFDF85', '#F3B354', '#E88C4A'],
    aura: {
      word: 'Radiant',
      traits: [
        { name: 'Golden', line: 'You carry afternoon sunshine right in your pocket.' },
        { name: 'Brave', line: 'Your generous heart shines without hesitation.' },
        { name: 'Sunny', line: 'Friends naturally gather around your warm glow.' },
      ],
      colors: [
        { name: 'Crown Gold', hex: '#FFDF85', meaning: 'Celebrates joy, warmth, and natural radiance.' },
        { name: 'Honey Amber', hex: '#F3B354', meaning: 'Pours rich golden confidence into every step.' },
        { name: 'Sunset Saffron', hex: '#E88C4A', meaning: 'Adds regal sparkle that lingers past dusk.' },
      ],
    },
    oils: [
      {
        name: 'Mandarin',
        tier: 'top',
        origin: 'Sicily, Italy',
        feel: 'Juicy sunlit citrus bursting with cheer.',
        scentTag: 'Bright & juicy',
        icon: '/images/oil-mandarin.webp',
      },
      {
        name: 'Saffron',
        tier: 'heart',
        origin: 'Kashmir Valley',
        feel: 'Spun crimson-gold spice fit for a storybook crown.',
        scentTag: 'Golden & spiced',
        icon: '/images/oil-saffron.webp',
      },
      {
        name: 'Honey',
        tier: 'base',
        origin: 'Provence Meadows',
        feel: 'Liquid golden nectar warmed by summer sun.',
        scentTag: 'Sweet & ambered',
        icon: '/images/oil-honey.webp',
      },
    ],
    effects: [
      { note: 'Mandarin', effect: 'Lights your smile like morning sun.' },
      { note: 'Saffron', effect: 'Crowns your aura with warm splendour.' },
      { note: 'Honey', effect: 'Leaves a golden glow everywhere you go.' },
    ],
    wear: { when: 'Golden hour', mood: 'Warm & radiant', moment: 'Festive evenings' },
    longevity: '7-9 hours',
    longevityPct: 90,
    sillage: 'Radiant',
    sillagePct: 86,
    cardGradient: 'linear-gradient(150deg, #FFEDB3 0%, #FAD49B 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #FFF1BF 0%, #FCD9A1 55%, #F7C78C 100%)',
    darkCardText: false,
    accentHex: '#B8741E',
    blurb: 'Sunlit mandarin, golden saffron, and warm wildflower honey made to shine softly.',
    storyBase:
      'Once upon a time, {subject} borrowed a tiny crown spun from afternoon sunbeams. Even on cloudy evenings, its warm golden glow turned shadows into storybook theatres.',
    storyThird: 'With a generous heart, {pronoun} lights up every sky {pronoun} steps beneath.',
    signImage: '/images/sign-leo.webp',
    bottleImage: '/images/bottle-leo.webp',
    heroBottleImage: '/images/bottle-hero-leo.webp',
    auraOrbImage: '/images/aura-orb-leo.webp',
    figureImage: '/images/figure-leo.webp',
    constellation: {
      stars: [
        { x: 30, y: 24 },
        { x: 44, y: 18 },
        { x: 54, y: 28 },
        { x: 42, y: 42 },
        { x: 56, y: 56 },
        { x: 80, y: 52 },
        { x: 74, y: 74 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [4, 6],
      ],
    },
  },
  {
    id: 'virgo',
    name: 'Virgo',
    symbol: '♍',
    dates: 'Aug 23 – Sep 22',
    startMonth: 8,
    startDay: 23,
    endMonth: 9,
    endDay: 22,
    element: 'Earth',
    planet: 'Mercury',
    perfume: 'Garden Hush',
    notes: ['Lavender', 'Pear', 'Cedar'],
    pyramid: {
      top: 'French highland lavender & cool chamomile',
      heart: 'Crisp orchard pear & white sage',
      base: 'Soft Atlas cedarwood & clean linen musk',
    },
    auraWord: 'Serene',
    auraPhrase: 'Pure · Thoughtful · Calm',
    auraColors: ['#B8D4BE', '#DFD3F2', '#F5E8D6'],
    aura: {
      word: 'Serene',
      traits: [
        { name: 'Pure', line: 'You love simple beauty and crisp, clear air.' },
        { name: 'Thoughtful', line: 'You remember every tiny detail that matters.' },
        { name: 'Calm', line: 'Your quiet grace brings order to busy rooms.' },
      ],
      colors: [
        { name: 'Garden Sage', hex: '#B8D4BE', meaning: 'Refreshes the senses like dew on green leaves.' },
        { name: 'Hush Lavender', hex: '#DFD3F2', meaning: 'Soothes busy thoughts into peaceful rhythm.' },
        { name: 'Linen Cream', hex: '#F5E8D6', meaning: 'Feels like sunlit paper and fresh mornings.' },
      ],
    },
    oils: [
      {
        name: 'Lavender',
        tier: 'top',
        origin: 'Haute-Provence, France',
        feel: 'Breezy purple blossoms brushed by hillside wind.',
        scentTag: 'Herbal & calm',
        icon: '/images/oil-lavender.webp',
      },
      {
        name: 'Pear',
        tier: 'heart',
        origin: 'Normandy Orchards',
        feel: 'Delicate golden fruit, crisp and softly sweet.',
        scentTag: 'Fresh & juicy',
        icon: '/images/oil-pear.webp',
      },
      {
        name: 'Cedar',
        tier: 'base',
        origin: 'Atlas Mountains',
        feel: 'Clean, storybook-library wood with gentle warmth.',
        scentTag: 'Crisp & woody',
        icon: '/images/oil-cedar.webp',
      },
    ],
    effects: [
      { note: 'Lavender', effect: 'Hushes the noise around your day.' },
      { note: 'Pear', effect: 'Brightens your thoughts with fresh clarity.' },
      { note: 'Cedar', effect: 'Steadies your step in quiet grace.' },
    ],
    wear: { when: 'Crisp mornings', mood: 'Clear & peaceful', moment: 'Bookshop strolls' },
    longevity: '6-8 hours',
    longevityPct: 80,
    sillage: 'Soft to Moderate',
    sillagePct: 65,
    cardGradient: 'linear-gradient(150deg, #DDE9DC 0%, #FAF0E4 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #DCEAD9 0%, #F7EFE3 56%, #E8E1F4 100%)',
    darkCardText: false,
    accentHex: '#567B62',
    blurb: 'Hushed lavender sprigs, crisp pear, and gentle cedar like a moonlit botanical book.',
    storyBase:
      'Once upon a time, {subject} pressed starlight and lavender leaves between the pages of an old notebook. Every tiny detail bloomed into quiet harmony under {possessive} care.',
    storyThird: 'Peace settles effortlessly wherever {pronoun} pauses to breathe.',
    signImage: '/images/sign-virgo.webp',
    bottleImage: '/images/bottle-virgo.webp',
    heroBottleImage: '/images/bottle-hero-virgo.webp',
    auraOrbImage: '/images/aura-orb-virgo.webp',
    figureImage: '/images/figure-virgo.webp',
    constellation: {
      stars: [
        { x: 20, y: 34 },
        { x: 38, y: 46 },
        { x: 56, y: 36 },
        { x: 76, y: 26 },
        { x: 52, y: 62 },
        { x: 78, y: 72 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [1, 4],
        [2, 4],
        [4, 5],
      ],
    },
  },
  {
    id: 'libra',
    name: 'Libra',
    symbol: '♎',
    dates: 'Sep 23 – Oct 22',
    startMonth: 9,
    startDay: 23,
    endMonth: 10,
    endDay: 22,
    element: 'Air',
    planet: 'Venus',
    perfume: 'Silk Balance',
    notes: ['Peach blossom', 'Iris', 'Cashmere'],
    pyramid: {
      top: 'Blush peach blossom & pink pear',
      heart: 'Powdery Florentine iris & pale rose',
      base: 'Silky cashmere wood & cloud-soft musk',
    },
    auraWord: 'Graceful',
    auraPhrase: 'Poised · Dreamy · Sweet',
    auraColors: ['#F6D3E8', '#E4DCF6', '#F8C4B4'],
    aura: {
      word: 'Graceful',
      traits: [
        { name: 'Poised', line: 'You move through the world in effortless harmony.' },
        { name: 'Dreamy', line: 'You find poetry in pastel skies and soft light.' },
        { name: 'Sweet', line: 'Kindness comes naturally in every word you speak.' },
      ],
      colors: [
        { name: 'Silk Blush', hex: '#F6D3E8', meaning: 'Invites tender charm and gentle beauty.' },
        { name: 'Iris Mist', hex: '#E4DCF6', meaning: 'Balances heart and mind in dreamy calm.' },
        { name: 'Peach Silk', hex: '#F8C4B4', meaning: 'Glows softly like twilight ribbons.' },
      ],
    },
    oils: [
      {
        name: 'Peach blossom',
        tier: 'top',
        origin: 'Kyoto Gardens',
        feel: 'Fluttering blush petals drifting in spring air.',
        scentTag: 'Soft & fruity-floral',
        icon: '/images/oil-peach-blossom.webp',
      },
      {
        name: 'Iris',
        tier: 'heart',
        origin: 'Florence, Italy',
        feel: 'Velvet powdery bloom with fairy-tale elegance.',
        scentTag: 'Powdery & poised',
        icon: '/images/oil-iris.webp',
      },
      {
        name: 'Cashmere',
        tier: 'base',
        origin: 'Soft Amber Woods',
        feel: 'Plush, whisper-soft wood wrapped like a silk shawl.',
        scentTag: 'Silky & cozy',
        icon: '/images/oil-cashmere.webp',
      },
    ],
    effects: [
      { note: 'Peach blossom', effect: 'Brightens your mood with rosy grace.' },
      { note: 'Iris', effect: 'Brings poised, dreamy harmony.' },
      { note: 'Cashmere', effect: 'Drapes you in weightless silk comfort.' },
    ],
    wear: { when: 'Twilight hours', mood: 'Poised & dreamy', moment: 'Gallery evenings' },
    longevity: '6-8 hours',
    longevityPct: 82,
    sillage: 'Moderate',
    sillagePct: 72,
    cardGradient: 'linear-gradient(150deg, #F6D3E8 0%, #E4DCF6 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #F8D7EA 0%, #E6DEF8 55%, #F2DCE8 100%)',
    darkCardText: false,
    accentHex: '#94528A',
    blurb: 'Blush peach blossom, powdery iris, and airy cashmere spun into effortless harmony.',
    storyBase:
      'Once upon a time, {subject} balanced a feather and a falling star upon a ribbon of twilight silk. The evening sky hushed in admiration, painting the clouds in pastel rose.',
    storyThird: 'Beauty and kindness follow {pronoun} in perfectly gentle rhythm.',
    signImage: '/images/sign-libra.webp',
    bottleImage: '/images/bottle-libra.webp',
    heroBottleImage: '/images/bottle-hero-libra.webp',
    auraOrbImage: '/images/aura-orb-libra.webp',
    figureImage: '/images/figure-libra.webp',
    constellation: {
      stars: [
        { x: 50, y: 22 },
        { x: 24, y: 48 },
        { x: 76, y: 48 },
        { x: 34, y: 74 },
        { x: 66, y: 74 },
      ],
      lines: [
        [0, 1],
        [0, 2],
        [1, 2],
        [1, 3],
        [2, 4],
      ],
    },
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    symbol: '♏',
    dates: 'Oct 23 – Nov 21',
    startMonth: 10,
    startDay: 23,
    endMonth: 11,
    endDay: 21,
    element: 'Water',
    planet: 'Pluto',
    perfume: 'Midnight Spell',
    notes: ['Black plum', 'Patchouli', 'Incense'],
    pyramid: {
      top: 'Velvet black plum & dark cherry nectar',
      heart: 'Aged dark patchouli & midnight orchid',
      base: 'Smoky temple incense & warm vanilla resin',
    },
    auraWord: 'Mystic',
    auraPhrase: 'Deep · Magnetic · Poetic',
    auraColors: ['#8B5FBF', '#4A2B7E', '#E8B94A'],
    aura: {
      word: 'Mystic',
      traits: [
        { name: 'Deep', line: 'You feel stories far beneath the surface.' },
        { name: 'Magnetic', line: 'Your quiet presence holds every eye in the room.' },
        { name: 'Poetic', line: 'You find rare magic in moonlit midnight hours.' },
      ],
      colors: [
        { name: 'Spell Plum', hex: '#8B5FBF', meaning: 'Awakens velvet mystery and starry intrigue.' },
        { name: 'Midnight Indigo', hex: '#4A2B7E', meaning: 'Holds deep intuition and fearless loyalty.' },
        { name: 'Lantern Gold', hex: '#E8B94A', meaning: 'Gleams softly like a secret wish in the dark.' },
      ],
    },
    oils: [
      {
        name: 'Black plum',
        tier: 'top',
        origin: 'Bordeaux Orchards',
        feel: 'Lush midnight fruit with velvety sweetness.',
        scentTag: 'Dark & juicy',
        icon: '/images/oil-black-plum.webp',
      },
      {
        name: 'Patchouli',
        tier: 'heart',
        origin: 'Sumatra, Indonesia',
        feel: 'Rich forest-leaf depth smoothed with warm amber.',
        scentTag: 'Earthy & plush',
        icon: '/images/oil-patchouli.webp',
      },
      {
        name: 'Incense',
        tier: 'base',
        origin: 'Oman Frankincense',
        feel: 'Wisp of golden twilight smoke and calm wonder.',
        scentTag: 'Smoky & mystic',
        icon: '/images/oil-incense.webp',
      },
    ],
    effects: [
      { note: 'Black plum', effect: 'Draws intrigue with velvet sweetness.' },
      { note: 'Patchouli', effect: 'Deepens your magnetic starry calm.' },
      { note: 'Incense', effect: 'Casts a lingering midnight enchantment.' },
    ],
    wear: { when: 'Starlit nights', mood: 'Deep & enchanting', moment: 'Candlelit dinners' },
    longevity: '8-10 hours',
    longevityPct: 94,
    sillage: 'Radiant',
    sillagePct: 88,
    cardGradient: 'linear-gradient(150deg, #E3D2F5 0%, #CFC0EE 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #3D2075 0%, #26145E 55%, #1E1052 100%)',
    darkCardText: true,
    accentHex: '#6338A6',
    blurb: 'Velvety black plum, soft incense, and twilight patchouli steeped in quiet mystery.',
    storyBase:
      'Once upon a time, {subject} read the secret wishes hidden behind the darkest stars. Beneath the velvet midnight sky, {pronoun} kept a gentle lantern only true dreamers could see.',
    storyThird: 'Depth and wonder linger long after {pronoun} whispers goodnight.',
    signImage: '/images/sign-scorpio.webp',
    bottleImage: '/images/bottle-scorpio.webp',
    heroBottleImage: '/images/bottle-hero-scorpio.webp',
    auraOrbImage: '/images/aura-orb-scorpio.webp',
    figureImage: '/images/figure-scorpio.webp',
    constellation: {
      stars: [
        { x: 24, y: 22 },
        { x: 34, y: 34 },
        { x: 44, y: 44 },
        { x: 52, y: 58 },
        { x: 64, y: 72 },
        { x: 78, y: 66 },
        { x: 80, y: 54 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
      ],
    },
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    symbol: '♐',
    dates: 'Nov 22 – Dec 21',
    startMonth: 11,
    startDay: 22,
    endMonth: 12,
    endDay: 21,
    element: 'Fire',
    planet: 'Jupiter',
    perfume: 'Wild Compass',
    notes: ['Bergamot', 'Fig', 'Smoked vetiver'],
    pyramid: {
      top: 'Golden Calabrian bergamot & wild orange',
      heart: 'Sun-warmed purple fig & cardamom leaf',
      base: 'Smoked vetiver & soft golden cedar',
    },
    auraWord: 'Free',
    auraPhrase: 'Wild · Joyful · Faraway',
    auraColors: ['#F49F75', '#8D6FD1', '#E8B94A'],
    aura: {
      word: 'Free',
      traits: [
        { name: 'Wild', line: 'Your spirit always leans toward open skies.' },
        { name: 'Joyful', line: 'You turn detours into the very best tales.' },
        { name: 'Faraway', line: 'New horizons call your name like an old song.' },
      ],
      colors: [
        { name: 'Horizon Apricot', hex: '#F49F75', meaning: 'Sparks wanderlust and sunset optimism.' },
        { name: 'Twilight Violet', hex: '#8D6FD1', meaning: 'Opens your mind to big, boundless dreams.' },
        { name: 'Compass Gold', hex: '#E8B94A', meaning: 'Points your heart toward joyful discovery.' },
      ],
    },
    oils: [
      {
        name: 'Bergamot',
        tier: 'top',
        origin: 'Calabria, Italy',
        feel: 'Sparkling golden citrus crisp as mountain air.',
        scentTag: 'Zesty & bright',
        icon: '/images/oil-bergamot.webp',
      },
      {
        name: 'Fig',
        tier: 'heart',
        origin: 'Aegean Coast',
        feel: 'Sun-warmed purple fig with green leafy nectar.',
        scentTag: 'Lush & honeyed',
        icon: '/images/oil-fig.webp',
      },
      {
        name: 'Smoked vetiver',
        tier: 'base',
        origin: 'Haiti & Java',
        feel: 'Earthy campfire-kissed roots under wide stars.',
        scentTag: 'Earthy & warm',
        icon: '/images/oil-smoked-vetiver.webp',
      },
    ],
    effects: [
      { note: 'Bergamot', effect: 'Lifts your spirit like open-road wind.' },
      { note: 'Fig', effect: 'Adds sun-ripened joy to every step.' },
      { note: 'Smoked vetiver', effect: 'Keeps your wild compass warm past dusk.' },
    ],
    wear: { when: 'Golden sunsets', mood: 'Free & upbeat', moment: 'Weekend getaways' },
    longevity: '7-9 hours',
    longevityPct: 86,
    sillage: 'Moderate to Radiant',
    sillagePct: 78,
    cardGradient: 'linear-gradient(150deg, #FCE0CE 0%, #DDD3F6 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #FBDCC8 0%, #E7D0F0 54%, #D2C3F4 100%)',
    darkCardText: false,
    accentHex: '#8E4E8B',
    blurb: 'Bright bergamot, ripe fig, and smoked vetiver pointing straight toward distant horizons.',
    storyBase:
      'Once upon a time, {subject} followed a golden arrow straight past the edge of the sunset. Beyond every violet mountain waited a new song and a wider sky.',
    storyThird: 'With a laughing compass in {possessive} pocket, {pronoun} turns every path into a tale.',
    signImage: '/images/sign-sagittarius.webp',
    bottleImage: '/images/bottle-sagittarius.webp',
    heroBottleImage: '/images/bottle-hero-sagittarius.webp',
    auraOrbImage: '/images/aura-orb-sagittarius.webp',
    figureImage: '/images/figure-sagittarius.webp',
    constellation: {
      stars: [
        { x: 24, y: 66 },
        { x: 46, y: 46 },
        { x: 74, y: 24 },
        { x: 56, y: 26 },
        { x: 72, y: 44 },
        { x: 44, y: 70 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [3, 2],
        [2, 4],
        [1, 5],
      ],
    },
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    symbol: '♑',
    dates: 'Dec 22 – Jan 19',
    startMonth: 12,
    startDay: 22,
    endMonth: 1,
    endDay: 19,
    element: 'Earth',
    planet: 'Saturn',
    perfume: 'Frost Castle',
    notes: ['Juniper', 'Violet leaf', 'Oakmoss'],
    pyramid: {
      top: 'Crisp mountain juniper berry & frosted pine',
      heart: 'Silver violet leaf & iris root',
      base: 'Velvety oakmoss & clean white amber',
    },
    auraWord: 'Timeless',
    auraPhrase: 'Steady · Noble · Clear',
    auraColors: ['#9EB3CC', '#D0E7F5', '#E8B94A'],
    aura: {
      word: 'Timeless',
      traits: [
        { name: 'Steady', line: 'You build quiet wonders that stand the test of time.' },
        { name: 'Noble', line: 'Your poise feels calm, composed, and unmistakable.' },
        { name: 'Clear', line: 'You see straight to the summit even in winter mist.' },
      ],
      colors: [
        { name: 'Castle Slate', hex: '#9EB3CC', meaning: 'Anchors calm focus and quiet strength.' },
        { name: 'Frost Sky', hex: '#D0E7F5', meaning: 'Brings crisp mountain clarity to your mind.' },
        { name: 'Summit Gold', hex: '#E8B94A', meaning: 'Rewards patience with enduring shine.' },
      ],
    },
    oils: [
      {
        name: 'Juniper',
        tier: 'top',
        origin: 'Alpine Slopes',
        feel: 'Crisp frosted berries sparkling in cold air.',
        scentTag: 'Crisp & brisk',
        icon: '/images/oil-juniper.webp',
      },
      {
        name: 'Violet leaf',
        tier: 'heart',
        origin: 'Egyptian Delta',
        feel: 'Cool green silk with refined floral dew.',
        scentTag: 'Green & refined',
        icon: '/images/oil-violet-leaf.webp',
      },
      {
        name: 'Oakmoss',
        tier: 'base',
        origin: 'Balkan Forests',
        feel: 'Velvet woodland moss with classic, calm elegance.',
        scentTag: 'Mossy & timeless',
        icon: '/images/oil-oakmoss.webp',
      },
    ],
    effects: [
      { note: 'Juniper', effect: 'Sharpens your focus like crisp frost.' },
      { note: 'Violet leaf', effect: 'Dresses your aura in cool poise.' },
      { note: 'Oakmoss', effect: 'Grounds you in timeless, steady grace.' },
    ],
    wear: { when: 'Cool mornings', mood: 'Poised & focused', moment: 'Big milestones' },
    longevity: '7-9 hours',
    longevityPct: 88,
    sillage: 'Moderate',
    sillagePct: 74,
    cardGradient: 'linear-gradient(150deg, #D5DFEC 0%, #D0E7F5 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #D2DCEB 0%, #D4E9F7 55%, #E4E4F5 100%)',
    darkCardText: false,
    accentHex: '#445C7E',
    blurb: 'Crisp juniper, cool violet leaf, and silver oakmoss from a quiet castle in the clouds.',
    storyBase:
      'Once upon a time, {subject} climbed a silver staircase carved into a winter cloud. At the summit stood a tranquil castle where patient dreams always came true.',
    storyThird: 'Quiet strength and timeless grace shine softly in everything {pronoun} builds.',
    signImage: '/images/sign-capricorn.webp',
    bottleImage: '/images/bottle-capricorn.webp',
    heroBottleImage: '/images/bottle-hero-capricorn.webp',
    auraOrbImage: '/images/aura-orb-capricorn.webp',
    figureImage: '/images/figure-capricorn.webp',
    constellation: {
      stars: [
        { x: 20, y: 34 },
        { x: 50, y: 38 },
        { x: 80, y: 28 },
        { x: 64, y: 66 },
        { x: 36, y: 62 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 0],
      ],
    },
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    symbol: '♒',
    dates: 'Jan 20 – Feb 18',
    startMonth: 1,
    startDay: 20,
    endMonth: 2,
    endDay: 18,
    element: 'Air',
    planet: 'Uranus',
    perfume: 'Stardust Rain',
    notes: ['Sea mist', 'Pink grapefruit', 'White musk'],
    pyramid: {
      top: 'Silver sea mist & cool ozone breeze',
      heart: 'Sparkling pink grapefruit & wild bluebell',
      base: 'Weightless white musk & pale driftwood',
    },
    auraWord: 'Electric',
    auraPhrase: 'Bright · Original · Cool',
    auraColors: ['#9CE0E2', '#D9CEF5', '#F6D3E8'],
    aura: {
      word: 'Electric',
      traits: [
        { name: 'Bright', line: 'Your imagination hums like falling comet rain.' },
        { name: 'Original', line: 'You never copy a tale when you can invent one.' },
        { name: 'Cool', line: 'You stay effortlessly calm while dreaming big.' },
      ],
      colors: [
        { name: 'Comet Aqua', hex: '#9CE0E2', meaning: 'Sparks fresh invention and airy wonder.' },
        { name: 'Stardust Lilac', hex: '#D9CEF5', meaning: 'Connects your mind to dreamy future skies.' },
        { name: 'Nebula Pink', hex: '#F6D3E8', meaning: 'Adds warm humanity to your bright vision.' },
      ],
    },
    oils: [
      {
        name: 'Sea mist',
        tier: 'top',
        origin: 'Nordic Coast',
        feel: 'Weightless silver spray after a starry shower.',
        scentTag: 'Breezy & ozone',
        icon: '/images/oil-sea-mist.webp',
      },
      {
        name: 'Pink grapefruit',
        tier: 'heart',
        origin: 'Corsica, France',
        feel: 'Effervescent ruby citrus with electric zing.',
        scentTag: 'Sparkling & tart',
        icon: '/images/oil-pink-grapefruit.webp',
      },
      {
        name: 'White musk',
        tier: 'base',
        origin: 'Botanical Musk Accord',
        feel: 'Pure starlight softness floating close to skin.',
        scentTag: 'Clean & ethereal',
        icon: '/images/oil-white-musk.webp',
      },
    ],
    effects: [
      { note: 'Sea mist', effect: 'Refreshes your mind like silver rain.' },
      { note: 'Pink grapefruit', effect: 'Sparks bright, original ideas.' },
      { note: 'White musk', effect: 'Keeps your aura airy and weightless.' },
    ],
    wear: { when: 'Breezy days', mood: 'Fresh & inventive', moment: 'Creative sprints' },
    longevity: '6-8 hours',
    longevityPct: 78,
    sillage: 'Airy & Crisp',
    sillagePct: 68,
    cardGradient: 'linear-gradient(150deg, #CEF0F2 0%, #E4DCF6 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #CCF0F2 0%, #E2DBF7 55%, #E7E0FA 100%)',
    darkCardText: false,
    accentHex: '#337B8A',
    blurb: 'Shimmering sea mist, crisp pink grapefruit, and weightless musk like rain from a comet.',
    storyBase:
      'Once upon a time, {subject} tilted a crystal pitcher and poured shimmering stardust rain over a sleepy town. Suddenly every rooftop glowed with impossible, wonderful ideas.',
    storyThird: 'The sky remembers {pronoun} as the gentle rebel who teaches clouds to sing.',
    signImage: '/images/sign-aquarius.webp',
    bottleImage: '/images/bottle-aquarius.webp',
    heroBottleImage: '/images/bottle-hero-aquarius.webp',
    auraOrbImage: '/images/aura-orb-aquarius.webp',
    figureImage: '/images/figure-aquarius.webp',
    constellation: {
      stars: [
        { x: 18, y: 40 },
        { x: 34, y: 28 },
        { x: 50, y: 44 },
        { x: 66, y: 30 },
        { x: 82, y: 48 },
        { x: 52, y: 70 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [2, 5],
      ],
    },
  },
  {
    id: 'pisces',
    name: 'Pisces',
    symbol: '♓',
    dates: 'Feb 19 – Mar 20',
    startMonth: 2,
    startDay: 19,
    endMonth: 3,
    endDay: 20,
    element: 'Water',
    planet: 'Neptune',
    perfume: 'Dream Tide',
    notes: ['Water lily', 'Coconut milk', 'Soft amber'],
    pyramid: {
      top: 'Dewy blue water lily & soft rain',
      heart: 'Creamy coconut milk & moonlit white orchid',
      base: 'Soft golden amber & dreamy benzoin',
    },
    auraWord: 'Dreamy',
    auraPhrase: 'Soft · Poetic · Magical',
    auraColors: ['#D8CCF5', '#A8E0D4', '#E8B94A'],
    aura: {
      word: 'Dreamy',
      traits: [
        { name: 'Soft', line: 'Your kindness ripples outward like calm water.' },
        { name: 'Poetic', line: 'You hear music in rain and magic in daydreams.' },
        { name: 'Magical', line: 'Everything feels a little gentler when you arrive.' },
      ],
      colors: [
        { name: 'Dream Lilac', hex: '#D8CCF5', meaning: 'Opens the door to soft, poetic imagination.' },
        { name: 'Pond Seafoam', hex: '#A8E0D4', meaning: 'Soothes your spirit like floating lily pads.' },
        { name: 'Ripple Gold', hex: '#E8B94A', meaning: 'Catches moonbeams on tranquil water.' },
      ],
    },
    oils: [
      {
        name: 'Water lily',
        tier: 'top',
        origin: 'Kerala Backwaters',
        feel: 'Translucent petals floating on a quiet pond.',
        scentTag: 'Watery & serene',
        icon: '/images/oil-water-lily.webp',
      },
      {
        name: 'Coconut milk',
        tier: 'heart',
        origin: 'Malabar Coast',
        feel: 'Silky tropical cream, gentle and comforting.',
        scentTag: 'Milky & soft',
        icon: '/images/oil-coconut-milk.webp',
      },
      {
        name: 'Soft amber',
        tier: 'base',
        origin: 'Golden Resin Blend',
        feel: 'Hushed evening glow melting into skin.',
        scentTag: 'Dreamy & warm',
        icon: '/images/oil-soft-amber.webp',
      },
    ],
    effects: [
      { note: 'Water lily', effect: 'Floats your thoughts into gentle calm.' },
      { note: 'Coconut milk', effect: 'Softens the edges of a long day.' },
      { note: 'Soft amber', effect: 'Holds your daydreams in golden warmth.' },
    ],
    wear: { when: 'Rainy twilight', mood: 'Soft & poetic', moment: 'Quiet stargazing' },
    longevity: '6-8 hours',
    longevityPct: 82,
    sillage: 'Soft to Moderate',
    sillagePct: 68,
    cardGradient: 'linear-gradient(150deg, #E4DCF6 0%, #CBECE3 100%)',
    zodiacCardBg: 'linear-gradient(165deg, #E4DCF7 0%, #D2EEE6 55%, #D9E6F5 100%)',
    darkCardText: false,
    accentHex: '#4A7F78',
    blurb: 'Floating water lily, creamy coconut milk, and soft amber drifting on a moonlit pond.',
    storyBase:
      'Once upon a time, {subject} sailed a paper boat across a pond reflecting all twelve constellations. Two pastel koi swam beside it, painting gentle ripples of stardust.',
    storyThird: 'Magic always feels closer whenever {pronoun} shares a quiet daydream.',
    signImage: '/images/sign-pisces.webp',
    bottleImage: '/images/bottle-pisces.webp',
    heroBottleImage: '/images/bottle-hero-pisces.webp',
    auraOrbImage: '/images/aura-orb-pisces.webp',
    figureImage: '/images/figure-pisces.webp',
    constellation: {
      stars: [
        { x: 22, y: 26 },
        { x: 34, y: 44 },
        { x: 50, y: 68 },
        { x: 68, y: 50 },
        { x: 80, y: 32 },
        { x: 74, y: 22 },
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
      ],
    },
  },
];

export function getSignById(id) {
  if (!id) return null;
  const normalized = String(id).trim().toLowerCase();
  return ZODIAC_SIGNS.find((s) => s.id === normalized) || null;
}

/**
 * Determine Sun Sign from month (1-12) and day (1-31)
 */
export function getSignFromDate(month, day) {
  const m = Number(month);
  const d = Number(day);
  if (!m || !d) return null;

  for (const sign of ZODIAC_SIGNS) {
    if (sign.startMonth === sign.endMonth) {
      if (m === sign.startMonth && d >= sign.startDay && d <= sign.endDay) return sign;
    } else if (sign.startMonth < sign.endMonth) {
      if ((m === sign.startMonth && d >= sign.startDay) || (m === sign.endMonth && d <= sign.endDay)) {
        return sign;
      }
    } else {
      // Capricorn wraps across Dec -> Jan
      if ((m === sign.startMonth && d >= sign.startDay) || (m === sign.endMonth && d <= sign.endDay)) {
        return sign;
      }
    }
  }
  return ZODIAC_SIGNS[0];
}

/**
 * Determine Sky Mood from birth time (12-hour format + AM/PM) or unknown -> night
 * Dawn (5-10), Day (10-16), Dusk (16-20), Night (20-5)
 */
export function getSkyMood(hour12, period, unknownTime) {
  if (unknownTime || !hour12) return SKY_MOODS.night;
  let h = Number(hour12) % 12;
  if (period === 'PM') h += 12;

  if (h >= 5 && h < 10) return SKY_MOODS.dawn;
  if (h >= 10 && h < 16) return SKY_MOODS.day;
  if (h >= 16 && h < 20) return SKY_MOODS.dusk;
  return SKY_MOODS.night;
}

/**
 * Build the 3-sentence fairy tale personalized with optional first name and sky mood.
 */
export function buildPersonalizedStory(sign, firstName, skyMood) {
  const cleanName = (firstName || '').trim();
  const hasName = cleanName.length > 0;

  const subject = hasName ? `a dreamer named ${cleanName}` : 'a quiet little star';
  const pronoun = hasName ? cleanName : 'you';
  const possessive = hasName ? `${cleanName}'s` : 'your';

  const base = sign.storyBase
    .replaceAll('{subject}', subject)
    .replaceAll('{pronoun}', pronoun)
    .replaceAll('{possessive}', possessive);

  const moodLine = skyMood?.storyLine || SKY_MOODS.night.storyLine;
  return `${base} ${moodLine}`;
}

/**
 * Return 4 cross-sell neighbours: the 2 other signs sharing the same element + 2 adjacent zodiac signs.
 */
export function getNeighbourSigns(sign) {
  if (!sign) return [];
  const sameElement = ZODIAC_SIGNS.filter(
    (s) => s.element === sign.element && s.id !== sign.id
  );
  const idx = ZODIAC_SIGNS.findIndex((s) => s.id === sign.id);
  const prev = ZODIAC_SIGNS[(idx + 11) % 12];
  const next = ZODIAC_SIGNS[(idx + 1) % 12];
  const combined = [...sameElement];
  for (const candidate of [prev, next]) {
    if (candidate && candidate.id !== sign.id && !combined.some((c) => c.id === candidate.id)) {
      combined.push(candidate);
    }
  }
  return combined.slice(0, 4);
}
