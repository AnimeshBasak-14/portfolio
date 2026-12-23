import Image from "next/image";
import { ArrowUpRight, ChevronRight, Github, Linkedin, MapPin } from "lucide-react";
import { personalData as me, personalFacts } from "@/data/personal";
import { educationData as schools, timelineData } from "@/data/timeline";
import { researchData } from "@/data/research";
import { projectsData, conformanceProject } from "@/data/projects";
import { articlesData } from "@/data/articles";
import { ContactForm } from "@/components/site/ContactForm";
import { findPlace, type Stop } from "./places";

import { skills, certificates } from "@/data/town";

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="outlink" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
export function Details({
  id,
  visit,
  mailEnabled,
}: {
  mailEnabled: boolean;
  id: Stop;
  visit: (id: Stop) => void;
}) {
  const go = (stop: Stop) => (
    <button className="next-place" key={stop} onClick={() => visit(stop)}>
      {findPlace(stop)?.title}
      <ChevronRight size={18} />
    </button>
  );
  const next = { school: "higher", higher: "btech", btech: "phd", phd: "research" } as const;
  const roles = timelineData.filter((e) => e.type !== "education");
  switch (id) {
    case "home":
      return (
        <>
          <div className="intro-person">
            <Image src="/animesh-basak.jpg" alt="Animesh Basak" width={96} height={96} />
            <div>
              <h3>Hi, I’m Animesh.</h3>
              <span>
                <MapPin size={16} /> IIT Roorkee, India
              </span>
            </div>
          </div>
          <p>{me.tagline}</p>
          <p>{me.bio[1]}</p>
          <div className="socials">
            <External href={me.github}>
              <Github size={18} />
              GitHub
            </External>
            <External href={me.linkedin}>
              <Linkedin size={18} />
              LinkedIn
            </External>
            <External href={me.x}>X</External>
          </div>
          <h3>Beyond the lab</h3>
          <ul className="personal-facts">
            {personalFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          {go("education")}
          {go("research")}
          {go("contact")}
        </>
      );
    case "education":
      return (
        <>
          <p>My path from school in Arunachal Pradesh to autonomous driving research in Roorkee.</p>
          {(["school", "higher", "btech", "phd"] as const).map((stop) => (
            <button key={stop} className="next-place" onClick={() => visit(stop)}>
              <span>
                {findPlace(stop)?.title}
                <small>{[schools[stop].score, schools[stop].organization].filter(Boolean).join(" · ")}</small>
              </span>
              <ChevronRight />
            </button>
          ))}
        </>
      );
    case "school":
    case "higher":
    case "btech":
    case "phd": {
      const e = schools[id];
      return (
        <>
          {e.year && <small>{e.year}</small>}
          <h3>{e.organization ?? e.role}</h3>
          {e.organization && <p>{e.role}</p>}
          {e.score && (
            <div className="school-score">
              <strong>{e.score}</strong>
              <span>{id === "higher" ? "School topper · CBSE" : "Overall score"}</span>
            </div>
          )}
          <p>{e.description}</p>
          {id === "school" && <External href={me.linkedin}>Volunteer experience</External>}
          {e.technologies.length > 0 && (
            <div className="topics">
              {e.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
          {go(next[id])}
        </>
      );
    }
    case "experience":
      return (
        <>
          {roles.map((e) => (
            <article key={e.organization}>
              <small>
                {e.year} · {e.location}
              </small>
              <h3>{e.organization}</h3>
              <strong>{e.role}</strong>
              <p>{e.description}</p>
              {e.certificateUrl && <External href={e.certificateUrl}>Internship certificate</External>}
            </article>
          ))}
          <External href={me.linkedin}>Experience on LinkedIn</External>
        </>
      );
    case "certificates":
      return (
        <>
          {certificates.map(([date, title, issuer, url]) => (
            <article key={title}>
              <small>{date}</small>
              <h3>{title}</h3>
              <p>{issuer}</p>
              <External href={url}>{url === me.linkedin ? "Listed on LinkedIn" : "View credential"}</External>
            </article>
          ))}
          {roles
            .filter((e) => e.certificateUrl)
            .map((e) => (
              <article key={e.organization}>
                <small>{e.year}</small>
                <h3>{e.organization}</h3>
                <External href={e.certificateUrl!}>View certificate</External>
              </article>
            ))}
        </>
      );
    case "projects":
      return (
        <>
          {projectsData.map((p) => (
            <article key={p.slug}>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <a className="outlink" href={"/projects/" + p.slug}>
                Explore project <ChevronRight size={16} />
              </a>
            </article>
          ))}
          <article>
            <h3>Raah</h3>
            <p>A Flutter app for finding exam notices and official Indian government portals.</p>
            <External href={me.github + "/margdarshak"}>GitHub repository</External>
          </article>
          <article>
            <small>{conformanceProject.context}</small>
            <h3>{conformanceProject.title}</h3>
            <p>{conformanceProject.summary}</p>
            <External href={conformanceProject.codeUrl}>Project code on GitHub</External>
          </article>
          <External href={me.github}>All public repositories</External>
        </>
      );
    case "skills":
      return (
        <>
          {skills.map(([title, description, label, repo]) => (
            <article key={repo}>
              <h3>{title}</h3>
              <p>{description}</p>
              <External href={me.github + "/" + repo}>{label}</External>
            </article>
          ))}
          {go("certificates")}
        </>
      );
    case "writing":
      return (
        <>
          {articlesData.map((a) => (
            <article key={a.slug}>
              <small>{a.date}</small>
              <h3>{a.title}</h3>
              <p>{a.subtitle}</p>
              <a className="outlink" href={"/writing/" + a.slug}>
                Read article <ChevronRight />
              </a>
            </article>
          ))}
          <External href={me.medium}>My writing on Medium</External>
        </>
      );
    case "research":
      return (
        <>
          {researchData.map((r) => (
            <article key={r.id}>
              <small>{r.status}</small>
              <h3>{r.title}</h3>
              <p>{r.plainSummary}</p>
              {r.codeUrl && <External href={r.codeUrl}>Reproduction code</External>}
            </article>
          ))}
          <a className="outlink" href="/profile#research">
            See my driving simulations <ChevronRight />
          </a>
        </>
      );
    case "contact":
      return (
        <>
          <p>Get in touch about research, engineering roles or a project you’re working on.</p>
          <External href={me.linkedin}>Message me on LinkedIn</External>
          {mailEnabled ? (
            <ContactForm />
          ) : (
            <>
              <External href={me.github}>
                <Github size={18} />
                Find me on GitHub
              </External>
              {go("projects")}
              {go("research")}
            </>
          )}
        </>
      );
  }
}
