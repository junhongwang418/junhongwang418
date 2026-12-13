# AppFolio: Software Engineer

May 2021 - June 2023

I worked at AppFolio from May 2021 to June 2023, first as a Software Engineer and, from August 2022, as Software Engineer II. Most of my work was on Lisa, AppFolio's AI leasing assistant. In my last year I also worked on a new revenue management product.

## Lisa

Lisa texted and emailed prospective tenants and scheduled property showings for property managers. It came from Dynasty, a startup AppFolio acquired. The team was five or six engineers, a QA engineer, a product manager and an engineering manager.

Lisa was built before large language models. A classifier labeled each incoming message, and rules decided what to do next. When Lisa wasn't confident, a human operator took over the conversation.

- Counteroffers. When a prospect turned down the showing time Lisa offered, the conversation used to go to a human operator. I added a new message classification and the logic for Lisa to propose another time itself.
- Translation for operators. I added translation of incoming messages with DeepL, so operators could handle conversations in languages they didn't speak without copying text into Google Translate.
- Lead parsing. Leads arrived as emails from many listing sites. Lisa parsed them with a template per site and fell back to a machine-learning model for sites without one. I worked on this parser.
- Property management sync. Because Lisa started outside AppFolio, it synced with several property management systems, including Yardi and AppFolio Property Manager. After the acquisition, AppFolio's system became the main connector, and I added features to that integration.
- Calendar sync. I worked on syncing showings with Google and Microsoft calendars, and added an adapter layer so each provider's data was converted into one format before it reached the scheduling logic.
- Application forecast. I worked on a forecast of how many rental applications a property would receive, based on seasonal trends and past data.
- Operator tools. I improved the command center operators used when Lisa handed them a conversation, including its reply templates.

Engineers sometimes joined customer support on visits to property management offices. I went along to watch how clients used the product and hear what they wanted from it.

When a new engineer joined the team, I helped them get started through pair programming and code reviews.

## Revenue management

After my promotion I moved to a new product that recommended rent prices for each unit. I worked on its Ruby on Rails backend and its frontend, learning Rails and AppFolio's larger codebase along the way. It launched to a first group of beta customers, with features rolled out in batches.

## Other

- Contributed small features to react-gears, AppFolio's open-source React component library.
- Led a trial of Sourcegraph for code search across AppFolio's codebase.

Stack: Java, TypeScript, React, GraphQL, MySQL and AWS on Lisa; Ruby on Rails, TypeScript and Next.js on revenue management.
