import { Experiments } from "../PortfolioStory";
import AmzPrepTool from "./project_list/amz-prep-tool/AmzPrepTool";
import UWMADxCoursera from "./project_list/uw_coursera/UWMADxCoursera";
import FosterDesign from "./project_list/foster_design/FosterDesign";
import RedfinProject from "./project_list/redfin_project/RedfinProject";
import LMSAutomation from "./project_list/lms_automation/LMSAutomation";
import Wishes from "./project_list/wishes/Wishes";

import mba from "./project_list/foster_design/img/neg_home.png";
import aws from "./project_list/amz-prep-tool/img/ss1.png";
import lms from "./project_list/lms_automation/img/lesson_plan.png";
import energy from "./project_list/uw_coursera/img/energy.jpeg";
import wishes from "./project_list/wishes/img/wishes.png";

export const projects = [
  { slug: "hybrid-mba", title: "Hybrid MBA Course Design", field: "Foster School of Business", image: mba, component: FosterDesign },
  { slug: "interview-prep", title: "AWS Interview Prep Tool", field: "Front-End Development", image: aws, component: AmzPrepTool },
  { slug: "lms-automation", title: "LMS Content Generation", field: "Course Automation", image: lms, component: LMSAutomation },
  { slug: "coursera", title: "Open Courses on Coursera", field: "University of Wisconsin–Madison", image: energy, component: UWMADxCoursera },
  { slug: "caregiver-training", title: "WISHes Caregiver Training", field: "Interactive Learning", image: wishes, component: Wishes },
  { slug: "inkscape", title: "An Introduction to Inkscape", field: "Redfin Demo Project", image: "/redfin/story_content/thumbnail.jpg", component: RedfinProject },
];

const selectedWork = projects.filter((project) => project.slug !== "caregiver-training");

export default function Projects() {
  const projectCount = `${selectedWork.length} ${selectedWork.length === 1 ? "Project" : "Projects"}`;
  return <section id="projects" className="works wrap">
    <div className="section-heading"><h2>Selected Work</h2><span>{projectCount}</span></div>
    <div className="work-grid">{selectedWork.map(project =>
      <a className={"ui fluid card work " + project.slug} key={project.slug} href={"#work/" + project.slug}>
        <div className="cover"><img src={project.image} alt="" loading="lazy" /></div>
        <div className="content work-info"><span>{project.field}</span><h3>{project.title}</h3><b aria-hidden="true">↗</b></div>
      </a>)}</div>
    <Experiments/>
  </section>;
}
