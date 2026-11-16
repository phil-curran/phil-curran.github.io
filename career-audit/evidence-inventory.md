# Evidence inventory

## LiaScript authoring fork

**Source:** Phil’s firsthand account and read-only Gitea metadata for `lia_fork` (primary language TypeScript).

**Authoring problem and contribution:** Phil wanted authors to maintain lessons independently. He reports that the fork accepts separate Markdown lesson files and compiles them into the main Markdown course file. This is an implemented capability according to Phil. No adoption or time-saving claim has been established.

**Design goals:** Modernize the front end, explore Tailwind CSS and a React-like framework, and expand the types of learning objects using ideas from his earlier `open-learning-platform` and `h5p_rewrite` work. The specific framework, styling implementation and shipped learning objects need validation.

**Portfolio evidence to collect:** Phil selected a purpose-built synthetic feature course. The inspected repository example organizes separate MDX lessons through a course.json manifest. [Paper Moon Observatory](../career-output/lia-demo/course.json) uses that layout and original content. The manifest paths were checked. Rendering and the reported single-Markdown compilation step still need runtime verification.

## Quiz-game prototype

**Source:** Phil’s firsthand account, interpreting his Kahoot paragraph as describing `kahoot_clone`. Gitea metadata identifies TypeScript as the primary language.

**Purpose and status:** Phil describes an experiment to build an open-source alternative to the paid quiz service Kahoot and change interactions he found awkward. It has not been used in production. Public source release and license are unverified.

**Demo:** Phil says he can show a fully functional demo using synthetic content. For the LiaScript fork he specifically requested a synthetic feature course. Demo has not been inspected. Public hosting and distribution permissions remain unconfirmed.

**Evidence to collect:** Phil reports that quiz authors can import, manage and export JSON question banks. Demonstrate this by importing a synthetic bank, editing one question, exporting and reopening it. Confirm the accepted JSON schema and test the round trip. A Snowflake database as a future source of question banks is a design possibility only.
