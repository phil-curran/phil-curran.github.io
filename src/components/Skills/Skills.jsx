import { useRef, useState } from "react";
import { skillGroups } from "./skillGroups";

function groupSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  function move(index, direction) {
    const last = skillGroups.length - 1;
    const target = direction === "first" ? 0
      : direction === "last" ? last
      : direction === "prev" ? (index === 0 ? last : index - 1)
      : (index === last ? 0 : index + 1);
    setActive(target);
    tabs.current[target]?.focus();
  }

  return (
    <section id="skills" className="skills wrap">
      <h2>Skills &amp; Tools</h2>
      <div className="skill-browser">
        <div className="skill-tabs" role="tablist" aria-orientation="vertical" aria-label="Skill groups">
          {skillGroups.map(({ title }, index) => {
            const slug = groupSlug(title);
            const selected = index === active;
            return (
              <button
                key={title}
                ref={(node) => { tabs.current[index] = node; }}
                id={"skill-tab-" + slug}
                className="skill-tab"
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={"skill-panel-" + slug}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                    event.preventDefault();
                    move(index, "next");
                  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    move(index, "prev");
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    move(index, "first");
                  } else if (event.key === "End") {
                    event.preventDefault();
                    move(index, "last");
                  }
                }}
              >
                <span>{title}</span>
              </button>
            );
          })}
        </div>
        <div className="skill-panels">
          {skillGroups.map(({ title, skills }, index) => {
            const slug = groupSlug(title);
            return (
              <div
                key={title}
                className="skill-panel"
                role="tabpanel"
                id={"skill-panel-" + slug}
                aria-labelledby={"skill-tab-" + slug}
                hidden={index !== active}
                tabIndex={0}
              >
                <ul className="skill-grid">
                  {skills.map(({ name, image, icon: Icon, href }) => {
                    const card = (
                      <>
                        <span className="skill-symbol" aria-hidden="true">
                          {image ? <img src={image} alt="" loading="lazy" /> : <Icon />}
                        </span>
                        <span>{name}</span>
                      </>
                    );
                    return (
                      <li key={name}>
                        {href ? (
                          <a className="skill-card" href={href} target="_blank" rel="noopener noreferrer">
                            {card}
                          </a>
                        ) : (
                          <div className="skill-card">{card}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
