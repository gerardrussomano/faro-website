/** The example business in scenes 2 and 4. It does not exist, and the page says so wherever it appears. */
export const shop = {
  name: 'Brine & Wendel',
  street: '12 Example Street',
  phone: '555 0142',
  hours: [
    { days: 'Tuesday to Friday', time: '9 to 6' },
    { days: 'Saturday', time: '8 to 5' },
  ],
  weight: '250 g',
  cheeses: [
    { id: 'gouda', name: 'Aged Gouda', price: 7.4 },
    { id: 'cheddar', name: 'Farm Cheddar', price: 6.8 },
    { id: 'mountain', name: 'Alpine', price: 8.2 },
    { id: 'blue', name: 'Blue', price: 7.9 },
    { id: 'washed', name: 'Washed rind', price: 6.5 },
    { id: 'goat', name: 'Fresh goat', price: 5.6 },
  ],
} as const;
export const euro = (n: number) => `€${n.toFixed(2)}`;

/** Its day so far, when scene 4 opens: grams in the cheese room, and the orders that came in. */
export const day = {
  stock: { gouda: 4500, cheddar: 3250, mountain: 2750, blue: 1000, washed: 1750, goat: 1250 },
  orders: [
    { n: 12, lines: [['goat', 250], ['blue', 250]], cents: 1350, state: 'ready' },
    { n: 11, lines: [['mountain', 500]], cents: 1640, state: 'collected' },
  ],
  count: 12, cents: 17190,
} as const;

/** The same shop's website before. Dated on purpose, but nothing on it is untrue of the shop. */
export const oldSite = {
  welcome: 'Welcome to our website !!',
  text: 'Dear customer, welcome to the website of Brine & Wendel. We have 6 kinds of cheese and we cut it for you while you wait. On this website you can find our prices, our opening hours and our address. You can also order by telephone. Click on the buttons for more information.',
  buttons: ['Home', 'The cheeses', 'Price list', 'Opening hours', 'Route', 'Order', 'Guestbook', 'Links'],
  sub: '~ your cheese specialist ~',
  hours: 'Opening hours', closed: 'Sunday and Monday CLOSED !!',
  contact: 'Contact', phone: 'Tel.',
  notice: 'ATTENTION !!', noticeText: 'We are open on SATURDAY from 8 o’clock !!', orderText: 'Order by telephone:',
  prices: 'PRICE LIST', cheese: 'Cheese', photo: 'Photo', price: 'Price per 250 gram',
  order: 'You can also order by telephone and collect it in the shop. Please have your list ready when you call.',
  pictures: 'PHOTOS OF OUR CHEESES',
  route: 'HOW TO FIND US', routeText: 'Our shop is at 12 Example Street. Click HERE for the route.',
  footer: 'This website is best viewed at 1024 x 768. Last update: 14-03-2009',
};
