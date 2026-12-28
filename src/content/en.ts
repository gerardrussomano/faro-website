/** Every word on the page, in English. Copy this file to add a language. */
export const en = {
  lang: 'en',
  meta: {
    title: 'Faro: websites for small businesses',
    description: 'Faro makes websites for small businesses, and the tools they run on. You answer an intake, AI drafts the site, a person reviews it, and it launches. All online.',
    imageAlt: 'The glass lens of a lighthouse at dusk, holding warm light inside its rings.',
  },
  header: { name: 'Faro', intake: 'Start your intake', skip: 'Skip to the content' },
  lens: {
    headline: ['Make your', 'small business', 'hard to miss.'],
    sentence: 'Faro makes websites for small businesses, and the tools they run on.',
    button: 'Start your intake',
    describe: 'The lens of a lighthouse at dusk: rings of cut glass in a steel frame, with a small lamp glowing behind them.',
    turn: 'Turn the lens',
  },
  pass: {
    headline: 'This is the website of a cheese shop we made up.',
    before: 'First its old website, in the dark: crowded, with small print, four kinds of lettering and the opening hours in three places. Then the light of the lens crosses it, and the same shop has the website below.',
    label: 'Example business.',
    caption: 'Same cheese, same prices, same hours.',
    shop: { headline: ['Six cheeses,', 'cut while', 'you wait.'], closed: 'Closed Sunday and Monday', call: 'Call 555 0142 to order' },
  },
  yours: {
    headline: 'Sailors know a lighthouse by its flash.',
    lead: 'Type your business name and the lens will play yours.',
    noScript: 'With JavaScript on, you can type your business name here and see its own flash, and a sketch of a homepage that carries it.',
    describe: 'The whole lens at night, eight panels of cut glass in a steel frame, flashing a rhythm.',
    name: 'Your business name', namePlaceholder: 'Type it here',
    trade: 'Your trade',
    trades: { bakery: 'Bakery or café', table: 'Restaurant', hair: 'Hair or beauty', build: 'Building or repairs', shop: 'Shop', practice: 'Practice or clinic', other: 'Something else' },
    sketch: 'Sketch my homepage',
    pause: 'Stop the light', play: 'Start the light',
    needName: 'Type your business name first.', needTrade: 'Pick your trade first. If it is not here, pick “Something else”.',
    /** The rhythm in words: "Two short flashes, one long, then four seconds of dark." */
    rhythm: { counts: ['', 'one', 'two', 'three', 'four', 'five'], short: 'short', long: 'long', flash: 'flash', flashes: 'flashes', dark: 'then {n} seconds of dark', ours: 'This is the flash for Faro: ' },
    result: 'This is a sketch, made from your name and trade. Your real site starts with the intake.',
    go: 'Start the intake for {name}',
    seen: 'A sketch of a homepage for {name}: {what}',
    kinds: {
      bakery: { what: 'the name in fat round letters on blue, above a row of fresh bread.', line: ['Order tonight,', 'collect it in the morning.'], button: 'Order for tomorrow' },
      table: { what: 'a dinner plate that works like a clock, to pick the hour of your table.', line: 'Pick an hour on the plate and the table is yours.', button: 'Keep my table' },
      hair: { what: 'a curtain of hair, cut dead straight above the list of services.', list: ['Cut', 'Colour', 'Blow-dry'], button: 'Book a chair' },
      build: { what: 'the name in heavy letters, standing on a spirit level.', ask: 'What needs fixing?', list: ['A leak', 'The roof', 'A wall', 'The wiring'], button: 'Ask for a quote' },
      shop: { what: 'the name printed on a paper bag, with the best things in the shop beside it.', ask: 'Take home today', list: ['Your best seller', 'The new arrival', 'The one people ask for'], button: 'See the whole shop' },
      practice: { what: 'an open appointment book, with the free times of this week.', line: 'Pick a time that suits you. No waiting on the phone.', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], button: 'Book this time' },
      other: { what: 'the name so large that it fills the page, and three short lines under it.', list: ['What you do, in one sentence.', 'Where people can find you.', 'How they reach you.'] },
    },
    blanks: { street: 'Your street, your town', hours: 'Your opening hours', phone: 'Your phone number', price: 'Your price' },
  },
} as const;
export type Copy = typeof en;
