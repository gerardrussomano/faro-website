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
} as const;
export type Copy = typeof en;
