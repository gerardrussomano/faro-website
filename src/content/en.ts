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
    describe: 'The lens of a lighthouse at dusk: rings of cut glass in a steel frame. Drag it sideways, or use the left and right arrow keys, to turn it.',
  },
} as const;
export type Copy = typeof en;
