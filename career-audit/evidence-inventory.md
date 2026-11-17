# Evidence inventory

## LiaScript authoring fork

**Evidence reviewed November 16, 2026.** Phil described a need to author lessons independently. The earlier local Paper Moon Observatory preview ran at revision `0d9a698`: the player loaded its first synthetic lesson with tabs and an accordion, and listed both lessons. The observed workflow uses a course manifest and separate MDX lesson files. A single merged Markdown output remains unverified.

**Latest work.** The next main revision, `b42555d574`, reworks the lesson editor and adds a course conversion script and converted course. The change touches rich-text editing, block selection, media fields, reordering, live preview, and editor API tests. React, TypeScript and Tailwind are present in the fork. These findings are from revision inspection; the new editor and converter have not been exercised in this review.

**Portfolio treatment.** Use [Paper Moon Observatory](../career-output/lia-demo/course.json) to show an author revising one lesson and checking its learner-facing result. Use original synthetic assets for the demonstration. Adoption and measured impact remain open.

## Course review tool

**Evidence reviewed November 16, 2026.** New Gitea candidate `reviewer`, main revision `560560772a`. The README, commit history, app layout and smoke-script listing support recording a local Next.js course-review prototype. Its documented workflow lets an administrator upload a course package, open a version for review and enroll reviewers. Reviewers can annotate the running course. The app provides a comment index and a view of collected xAPI statements.

**Status and scope.** The documented implementation stores data locally as JSON. Snowflake storage and deployment are future work. The repository includes a smoke script; its result, production use, adoption and Phil’s precise contribution remain unverified.

**Portfolio treatment.** Candidate for Learning Systems & AI on the strength of learning interoperability and review tooling. Pair it with the authoring fork if an original synthetic export can be opened in the review tool. Demonstrate one review comment and one learner event, without displaying internal course packages or reviewer identities. That cross-project workflow still needs a runtime check.

## Quiz-game prototype

**Source:** Phil’s firsthand account, interpreting his Kahoot paragraph as describing `kahoot_clone`. Gitea metadata identifies TypeScript as the primary language.

**Purpose and status:** Phil describes an experiment to build an open-source alternative to the paid quiz service Kahoot and change interactions he found awkward. It has not been used in production. Public source release and license are unverified.

**Demo:** Phil says he can show a fully functional demo using synthetic content. For the LiaScript fork he specifically requested a synthetic feature course. Demo has not been inspected. Public hosting and distribution permissions remain unconfirmed.

**Evidence to collect:** Phil reports that quiz authors can import, manage and export JSON question banks. Demonstrate this by importing a synthetic bank, editing one question, exporting and reopening it. Confirm the accepted JSON schema and test the round trip. A Snowflake database as a future source of question banks is a design possibility only.

## Published Snowflake University courses

Phil identified himself as a developer of all three courses. Snowflake’s public catalog verifies the titles, audiences, objectives and estimated learner effort. Individual responsibilities, enrollment and learner outcomes require separate evidence.

| Course | Audience and task documented by Snowflake | Estimated effort | Public evidence |
|---|---|---|---|
| Generative and Agentic AI for Executives | Executives and organizational leaders consider where to apply AI, how to govern adoption, and how to evaluate business value. The course uses cases and short demonstrations. | 30 minutes | [OD-SXGAEX](https://learn.snowflake.com/en/courses/OD-SXGAEX/) |
| Snowflake Multi-Factor Authentication Essentials (MFA) | Administrators, developers and other Snowflake users learn to apply MFA policies, use authentication tools and troubleshoot sign-in problems. | 30 minutes | [OD-MFA](https://learn.snowflake.com/en/courses/OD-MFA/) |
| Snowflake Well Architected On-Demand Training | Architects, account teams and partners learn to scope an architecture review, validate automated findings against a customer’s circumstances, and present prioritized recommendations. | 3 hours | [OD-SWAF](https://learn.snowflake.com/en/courses/OD-SWAF/) |

Résumé draft: Developed three on-demand Snowflake University courses covering AI adoption for executives, multi-factor authentication for platform users, and architecture reviews for technical teams and partners.

Case-study follow-up: Identify a design decision Phil personally made when translating the Well-Architected Review process into instruction, and the lesson or activity where a learner encounters it.
