import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { Experience } from "@/components/site/Experience";
import { HeroScene } from "@/components/site/HeroScene";
import { RewardChart } from "@/components/site/RewardChart";
import { SimulationVideo } from "@/components/site/SimulationVideo";
import { Skills } from "@/components/site/Skills";
import { articlesData } from "@/data/articles";
import { personalData } from "@/data/personal";
import { projectsData } from "@/data/projects";
import { researchData } from "@/data/research";

const Hero = () => (
  <section className="road overflow-x-clip">
    <div className="shell grid items-center gap-x-10 gap-y-8 pb-16 pt-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:py-10">
      <div className="lg:col-span-6 xl:col-span-5">
        <h1 className="text-display font-extrabold">{personalData.name}</h1>
        <p className="mt-6 max-w-[30rem] text-lead text-soft">
          {personalData.tagline} Ph.D. scholar at IIT Roorkee.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#research" className="btn btn-solid">
            See the research
          </Link>
          <Link href="/#contact" className="btn btn-line">
            Contact
          </Link>
        </div>
      </div>
      <div className="h-[30rem] lg:col-span-6 lg:h-[min(42rem,calc(100svh-9rem))] xl:col-span-7">
        <HeroScene />
      </div>
    </div>
  </section>
);

const Research = () => {
  const [driving, conformance] = researchData;
  return (
    <section id="research" className="paper py-20 sm:py-28">
      <div className="shell">
        <h2 className="text-title font-extrabold">Teaching a car to know what it doesn&apos;t know</h2>
        <p className="mt-5 max-w-measure text-lead text-soft">{driving.plainSummary}</p>
        <div className="mt-12">
          <SimulationVideo />
        </div>

        <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="text-heading font-bold">{driving.title}</h3>
            <p className="mt-2 text-base text-mute">
              {driving.status}. Supervised by {personalData.supervisor}.
            </p>
            <ul className="mt-6 grid gap-3">
              {driving.findings.map((finding) => (
                <li key={finding} className="border-t border-line pt-3">
                  {finding}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base text-mute">
              The code is private while the paper is under review.{" "}
              <Link href="/#contact" className="link text-ink">
                Ask for access
              </Link>
            </p>
          </div>
          <RewardChart />
        </div>

        <div className="mt-20 grid gap-x-16 gap-y-6 border-t border-line pt-10 lg:grid-cols-2">
          <div>
            <h3 className="text-heading font-bold">{conformance.title}</h3>
            <p className="mt-2 text-base text-mute">{conformance.status}</p>
          </div>
          <div>
            <p className="text-soft">{conformance.plainSummary}</p>
            <p className="mt-4 font-semibold">{conformance.findings.join(", with ")}.</p>
            {conformance.codeUrl && (
              <a href={conformance.codeUrl} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">
                Code on GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => (
  <section id="projects" className="paper border-t border-line py-20 sm:py-28">
    <div className="shell">
      <h2 className="text-title font-extrabold">Projects</h2>
      <div className="mt-10">
        {projectsData.map((project) => (
          <article key={project.slug} className="grid gap-x-16 gap-y-6 border-t border-line py-10 lg:grid-cols-2">
            <div>
              <h3 className="text-title font-extrabold">
                <Link href={`/projects/${project.slug}`} className="decoration-2 underline-offset-8 hover:underline">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-4 max-w-[34rem] text-lead text-soft">{project.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={`/projects/${project.slug}`} className="btn btn-solid">
                  How {project.title} works
                </Link>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    {project.liveLabel}
                  </a>
                )}
              </div>
            </div>
            <dl className="grid content-start">
              {project.facts.map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-4 first:pt-0 lg:first:pt-2">
                  <dt className="text-mute">{label}</dt>
                  <dd className="text-heading font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Writing = () => (
  <section id="writing" className="paper border-t border-line py-20 sm:py-28">
    <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="text-title font-extrabold">Writing</h2>
        <p className="mt-4 text-soft">
          More on{" "}
          <a href={personalData.medium} target="_blank" rel="me noopener noreferrer" className="link text-ink">
            Medium
          </a>
        </p>
      </div>
      <ul className="lg:col-span-8">
        {articlesData.map((article) => (
          <li key={article.slug}>
            <Link href={`/writing/${article.slug}`} className="group block">
              <h3 className="text-title font-bold decoration-2 underline-offset-8 group-hover:underline">{article.title}</h3>
              <p className="mt-4 max-w-measure text-lead text-soft">{article.subtitle}</p>
              <p className="mt-4 text-base text-mute">
                {article.date}, {article.readTime}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="road border-t border-line py-20 sm:py-28">
    <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
      <div>
        <h2 className="text-title font-extrabold">Get in touch</h2>
        <p className="mt-5 max-w-[30rem] text-lead text-soft">
          Write to me about research collaborations, autonomous systems or engineering roles.
        </p>
        <div className="mt-10 flex items-center gap-5">
          <Image
            src="/animesh-basak.jpg"
            alt="Animesh Basak"
            width={112}
            height={112}
            className="h-28 w-28 rounded-xl object-cover"
          />
          <p className="text-soft">
            Department of Computer Science and Engineering
            <br />
            IIT Roorkee, Uttarakhand, India
          </p>
        </div>
      </div>
      <ContactForm />
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      <Hero />
      <Research />
      <Projects />
      <Writing />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
