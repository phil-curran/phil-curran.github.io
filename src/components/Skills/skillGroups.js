import { FiCpu, FiDatabase, FiLink, FiSearch, FiShare2, FiTarget } from "react-icons/fi";
import { SiAmazonwebservices, SiGoogleappsscript, SiSnowflake } from "react-icons/si";
import imgAdobeCC from "../../assets/img/skills/AdobeCC.svg";
import imgBabel from "../../assets/img/skills/Babel.svg";
import imgBash from "../../assets/img/skills/Bash.svg";
import imgBootstrap from "../../assets/img/skills/Bootstrap.svg";
import imgCSS3 from "../../assets/img/skills/CSS3.svg";
import imgCSharp from "../../assets/img/skills/CSharp.svg";
import imgCanvas from "../../assets/img/skills/Canvas.svg";
import imgCaptivate from "../../assets/img/skills/Captivate.svg";
import imgChakraUI from "../../assets/img/skills/ChakraUI.svg";
import imgDaVinciResolve from "../../assets/img/skills/DaVinciResolve.svg";
import imgDjango from "../../assets/img/skills/Django.svg";
import imgDocker from "../../assets/img/skills/Docker.svg";
import imgExpress from "../../assets/img/skills/Express.svg";
import imgFigma from "../../assets/img/skills/Figma.svg";
import imgFirebase from "../../assets/img/skills/Firebase.svg";
import imgFlask from "../../assets/img/skills/Flask.svg";
import imgFusion360 from "../../assets/img/skills/Fusion360.svg";
import imgGit from "../../assets/img/skills/Git.svg";
import imgGithub from "../../assets/img/skills/Github.svg";
import imgHTML5 from "../../assets/img/skills/HTML5.svg";
import imgInkscape from "../../assets/img/skills/Inkscape.svg";
import imgJSON from "../../assets/img/skills/JSON.svg";
import imgJavascript from "../../assets/img/skills/Javascript.svg";
import imgJetBrains from "../../assets/img/skills/JetBrains.svg";
import imgJquery from "../../assets/img/skills/Jquery.svg";
import imgKirkpatrick from "../../assets/img/skills/Kirkpatrick.svg";
import imgLESS from "../../assets/img/skills/LESS.svg";
import imgLinux from "../../assets/img/skills/Linux.svg";
import imgMac from "../../assets/img/skills/Mac.svg";
import imgMaterialUI from "../../assets/img/skills/MaterialUI.svg";
import imgMongoDB from "../../assets/img/skills/MongoDB.svg";
import imgMySQL from "../../assets/img/skills/MySQL.svg";
import imgNPM from "../../assets/img/skills/NPM.svg";
import imgNode from "../../assets/img/skills/Node.svg";
import imgNotion from "../../assets/img/skills/Notion.svg";
import imgObsidian from "../../assets/img/skills/Obsidian.svg";
import imgPostman from "../../assets/img/skills/Postman.svg";
import imgPython from "../../assets/img/skills/Python.svg";
import imgQM from "../../assets/img/skills/QM.svg";
import imgREST from "../../assets/img/skills/REST.svg";
import imgReact from "../../assets/img/skills/React.svg";
import imgRecoil from "../../assets/img/skills/Recoil.svg";
import imgRedux from "../../assets/img/skills/Redux.svg";
import imgRise from "../../assets/img/skills/Rise.svg";
import imgSAM from "../../assets/img/skills/SAM.svg";
import imgSASS from "../../assets/img/skills/SASS.svg";
import imgSemanticUI from "../../assets/img/skills/SemanticUI.svg";
import imgStoryline from "../../assets/img/skills/Storyline.svg";
import imgSupabase from "../../assets/img/skills/Supabase.svg";
import imgTailwind from "../../assets/img/skills/Tailwind.svg";
import imgTypescript from "../../assets/img/skills/Typescript.svg";
import imgVSCode from "../../assets/img/skills/VSCode.svg";
import imgWebpack from "../../assets/img/skills/Webpack.svg";
import imgWindows from "../../assets/img/skills/Windows.svg";
import imgaddie from "../../assets/img/skills/addie.svg";
import imgdotnet from "../../assets/img/skills/dotnet.svg";
import imgubd from "../../assets/img/skills/ubd.svg";
import imgAdapt from "../../assets/icons/adapt-logo.png";
import imgAntigravity from "../../assets/icons/antigravity.svg";
import imgAppcues from "../../assets/icons/appcues-icon.svg";
import imgArtCraft from "../../assets/icons/artcraft.svg";
import imgCavalry from "../../assets/icons/cavalry.svg";
import imgClaude from "../../assets/icons/claude.svg";
import imgCodex from "../../assets/icons/codex.svg";
import imgCursor from "../../assets/icons/cursor.svg";
import imgDocebo from "../../assets/icons/Docebo_Full-Logo_White.svg";
import imgHyperFrames from "../../assets/icons/hyperframes.svg";
import imgLiaScript from "../../assets/icons/liascript.png";
import imgMarkdown from "../../assets/icons/Markdown.svg";
import imgMdx from "../../assets/icons/mdx.svg";
import imgPenpot from "../../assets/icons/penpot.svg";
import imgPortainer from "../../assets/icons/portainer.svg";
import imgRemotion from "../../assets/icons/remotion.svg";
import imgScorm from "../../assets/icons/scorm.svg";
import imgStreamlit from "../../assets/icons/streamlit.svg";
import imgXapi from "../../assets/icons/xapi.webp";

export const skillGroups = [
  {
    title: "Learning Platforms & Standards",
    skills: [
      { name: "LiaScript", image: imgLiaScript, href: "https://liascript.github.io/" },
      { name: "Adapt Learning", image: imgAdapt, href: "https://www.adaptlearning.org/" },
      { name: "Docebo", image: imgDocebo, href: "https://www.docebo.com/" },
      { name: "Canvas", image: imgCanvas, href: "https://www.instructure.com/canvas" },
      { name: "xAPI", image: imgXapi, href: "https://adlnet.gov/projects/xapi/" },
      { name: "SCORM", image: imgScorm, href: "https://adlnet.gov/projects/scorm/" },
      { name: "LTI", icon: FiLink, href: "https://www.1edtech.org/standards/lti" },
      { name: "LRS", icon: FiDatabase, href: "https://scorm.com/what-is-an-lrs-learning-record-store/" },
      { name: "Appcues", image: imgAppcues, href: "https://www.appcues.com/" },
    ],
  },
  {
    title: "AI & Development Assistants",
    skills: [
      { name: "AI / ML", icon: FiCpu },
      { name: "RAG", icon: FiSearch },
      { name: "MCP", icon: FiShare2, href: "https://modelcontextprotocol.io/" },
      { name: "Codex", image: imgCodex, href: "https://openai.com/codex/" },
      { name: "Cursor", image: imgCursor, href: "https://cursor.com/" },
      { name: "Antigravity", image: imgAntigravity, href: "https://antigravity.google/" },
      { name: "Claude", image: imgClaude, href: "https://claude.ai/" },
    ],
  },
  {
    title: "Cloud, Containers & Automation",
    skills: [
      { name: "Docker", image: imgDocker, href: "https://www.docker.com/" },
      { name: "Portainer", image: imgPortainer, href: "https://www.portainer.io/" },
      { name: "Snowflake", icon: SiSnowflake, href: "https://www.snowflake.com/" },
      { name: "Streamlit", image: imgStreamlit, href: "https://streamlit.io/" },
      { name: "AWS", icon: SiAmazonwebservices, href: "https://aws.amazon.com/" },
      { name: "Google Apps Script", icon: SiGoogleappsscript, href: "https://developers.google.com/apps-script" },
    ],
  },
  {
    title: "Instructional Design",
    skills: [
      { name: "ADDIE", image: imgaddie, href: "https://www.td.org/" },
      { name: "SAM", image: imgSAM },
      { name: "Kirkpatrick", image: imgKirkpatrick, href: "https://www.kirkpatrickpartners.com/" },
      { name: "Backward Design", image: imgubd, href: "https://jaymctighe.com/resources/" },
      { name: "Figma", image: imgFigma, href: "https://www.figma.com/" },
      { name: "Rise 360", image: imgRise, href: "https://www.articulate.com/360/rise/" },
      { name: "Storyline 360", image: imgStoryline, href: "https://www.articulate.com/360/storyline/" },
      { name: "Captivate", image: imgCaptivate, href: "https://www.adobe.com/products/captivate.html" },
      { name: "Adobe CC", image: imgAdobeCC, href: "https://www.adobe.com/creativecloud.html" },
      { name: "Quality Matters", image: imgQM, href: "https://www.qualitymatters.org/" },
      { name: "Technical Curriculum Design", icon: FiTarget },
    ],
  },
  {
    title: "Front-End Development",
    skills: [
      { name: "HTML5", image: imgHTML5, href: "https://html.spec.whatwg.org/" },
      { name: "CSS3", image: imgCSS3, href: "https://www.w3.org/Style/CSS/" },
      { name: "JavaScript", image: imgJavascript, href: "https://tc39.es/" },
      { name: "TypeScript", image: imgTypescript, href: "https://www.typescriptlang.org/" },
      { name: "React", image: imgReact, href: "https://react.dev/" },
      { name: "Redux", image: imgRedux, href: "https://redux.js.org/" },
      { name: "Recoil", image: imgRecoil, href: "https://recoiljs.org/" },
      { name: "Bootstrap", image: imgBootstrap, href: "https://getbootstrap.com/" },
      { name: "Material UI", image: imgMaterialUI, href: "https://mui.com/material-ui/" },
      { name: "Sass", image: imgSASS, href: "https://sass-lang.com/" },
      { name: "LESS", image: imgLESS, href: "https://lesscss.org/" },
      { name: "Chakra UI", image: imgChakraUI, href: "https://www.chakra-ui.com/" },
      { name: "Tailwind", image: imgTailwind, href: "https://tailwindcss.com/" },
      { name: "jQuery", image: imgJquery, href: "https://jquery.com/" },
      { name: "Semantic UI", image: imgSemanticUI, href: "https://semantic-ui.com/" },
      { name: "MDX", image: imgMdx, href: "https://mdxjs.com/" },
    ],
  },
  {
    title: "Back-End Development",
    skills: [
      { name: "Python", image: imgPython, href: "https://www.python.org/" },
      { name: "C#", image: imgCSharp, href: "https://dotnet.microsoft.com/languages/csharp" },
      { name: "Node.js", image: imgNode, href: "https://nodejs.org/" },
      { name: "Express.js", image: imgExpress, href: "https://expressjs.com/" },
      { name: ".NET", image: imgdotnet, href: "https://dotnet.microsoft.com/" },
      { name: "Flask", image: imgFlask, href: "https://flask.palletsprojects.com/" },
      { name: "Django", image: imgDjango, href: "https://www.djangoproject.com/" },
      { name: "MongoDB", image: imgMongoDB, href: "https://www.mongodb.com/" },
      { name: "Firebase", image: imgFirebase, href: "https://firebase.google.com/" },
      { name: "Supabase", image: imgSupabase, href: "https://supabase.com/" },
      { name: "MySQL", image: imgMySQL, href: "https://www.mysql.com/" },
      { name: "REST", image: imgREST },
      { name: "Webpack", image: imgWebpack, href: "https://webpack.js.org/" },
      { name: "Postman", image: imgPostman, href: "https://www.postman.com/" },
    ],
  },
  {
    title: "Development Tools",
    skills: [
      { name: "Git", image: imgGit, href: "https://git-scm.com/" },
      { name: "GitHub", image: imgGithub, href: "https://github.com/" },
      { name: "VS Code", image: imgVSCode, href: "https://code.visualstudio.com/" },
      { name: "JetBrains", image: imgJetBrains, href: "https://www.jetbrains.com/" },
      { name: "Bash", image: imgBash, href: "https://www.gnu.org/software/bash/" },
      { name: "Babel", image: imgBabel, href: "https://babeljs.io/" },
      { name: "JSON", image: imgJSON, href: "https://www.json.org/" },
      { name: "npm", image: imgNPM, href: "https://www.npmjs.com/" },
    ],
  },
  {
    title: "Creative & Desktop Tools",
    skills: [
      { name: "ArtCraft", image: imgArtCraft, href: "https://getartcraft.com/" },
      { name: "Penpot", image: imgPenpot, href: "https://penpot.app/" },
      { name: "Remotion", image: imgRemotion, href: "https://www.remotion.dev/" },
      { name: "HyperFrames", image: imgHyperFrames, href: "https://hyperframes.heygen.com/" },
      { name: "Cavalry", image: imgCavalry, href: "https://cavalry.studio/" },
      { name: "Windows", image: imgWindows, href: "https://www.microsoft.com/windows" },
      { name: "macOS", image: imgMac, href: "https://www.apple.com/macos" },
      { name: "Linux", image: imgLinux, href: "https://ubuntu.com/" },
      { name: "Markdown", image: imgMarkdown, href: "https://daringfireball.net/projects/markdown/" },
      { name: "Notion", image: imgNotion, href: "https://www.notion.com/" },
      { name: "Obsidian", image: imgObsidian, href: "https://obsidian.md/" },
      { name: "Fusion 360", image: imgFusion360, href: "https://www.autodesk.com/products/fusion-360/overview" },
      { name: "DaVinci Resolve", image: imgDaVinciResolve, href: "https://www.blackmagicdesign.com/products/davinciresolve" },
      { name: "Inkscape", image: imgInkscape, href: "https://inkscape.org/" },
    ],
  },
];
