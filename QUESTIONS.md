# Questions for you

Everything here is left off the page until you fill it in. Where a value goes is in brackets.

1. **Where should the intake form send its answers?** (`PUBLIC_INTAKE_ENDPOINT` in `.env`.) Until this is set, the form says it is not connected and nothing can be sent. This blocks launch.
2. **Contact email.** (`facts.email` in `src/content/facts.ts`.) Shown in the footer.
3. **KvK number, and the legal name behind Faro.** (`facts.kvk`, `facts.legalName`.) Shown in the footer. A Dutch business has to show its registration number, and visitors should be able to see which company they are dealing with.
4. **Privacy statement.** The form collects a name and an email address, so under the GDPR (AVG in the Netherlands) visitors must be told who holds the data, why, and for how long. I have not written one, because it would mean inventing how you handle data. (`facts.privacyUrl`; the form shows the link once it is set.)
5. **Prices.** Owners will wonder what it costs. Even a "from" price would answer the first question they have.
6. **Delivery time.** How long from intake to launch?
7. **Real client work you can show.** The page uses one invented cheese shop, labelled as an example everywhere it appears.
8. **The site's address.** (`SITE_URL` in `.env`.) Needed for the canonical link, sharing previews and the sitemap.
9. **Flashing light, one rare case.** On laptops and desktops, someone who races down the whole opening and back up within about a second can see four flashes in a second. On a normal scroll wheel that is in a few small spots, but jumping between the End and Home keys reaches about one twentieth of the picture. The guideline (WCAG 2.3.1) allows three. I left it, because the page only follows their own scrolling and stops when they stop. If you want it gone, the lamp could dim during such a rush.
