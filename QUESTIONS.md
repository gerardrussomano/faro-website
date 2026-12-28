# Questions for you

Everything here is left off the page until you fill it in. Where a value goes is in brackets.

1. **Who is behind Faro?** The legal name and the KvK number. (`facts.legalName`, `facts.kvk` in `src/content/facts.ts`, shown in the footer.) In all four audit rounds the test customer wanted to start an intake but stopped trusting the page here. A Dutch business also has to show its registration number.
2. **Prices.** The first thing owners ask. A "from" price would do, or a true sentence about when they hear the price.
3. **Delivery time.** How long from intake to launch?
4. **What happens after the intake?** Does Faro reply by email, does the owner see and approve the site before it goes live, and does sending the intake commit them to anything? The page now only says that there is a first draft and that you check it. In all four audit rounds this was one of the test customer's main doubts.
5. **A real address for the form.** The intake now goes to `studexconsulting@gmail.com` through the visitor's own email program (`facts.intakeEmail`). Some visitors have no email program set up and will have to copy their answers. An endpoint removes that step: set `PUBLIC_INTAKE_ENDPOINT` in `.env`. The address also carries another name than the page does, and in rounds 2 and 3 the test customer stopped there, and in round 4 they would look the name up first. The page now says that it is the address Faro uses. An address at Faro's own domain would settle it, or one sentence on how the two names belong together.
6. **Privacy statement.** The form collects a name and an email address, so under the GDPR (AVG in the Netherlands) visitors must be told who holds the data, why, and for how long, and which outside services process it. If their answers go into an AI service, that belongs in this statement, even though the page itself does not mention AI. I have not written one, because it would mean inventing how you handle data. (`facts.privacyUrl`; the form shows the link once it is set.)
7. **Real client work you can show.** The page uses one invented cheese shop, labelled as an example everywhere it appears.
8. **The site's address.** (`SITE_URL` in `.env`.) Needed for the canonical link, sharing previews and the sitemap.
9. **Flashing light: nothing needed from you.** The guideline (WCAG 2.3.1) allows three flashes in a second. I recorded twelve ways to race through the page on desktop and phone, and fourteen rides of hard flicks on a phone, which could still give four in round 4. There are now never more than three. See decisions 66, 74, 75 and 90.
10. **How is a tool or ERP made?** The page describes the process for websites only.
11. **Contact email in the footer.** (`facts.email`.) Still empty: the address in point 5 is used for the intake only.
