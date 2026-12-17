import { SkillIcon } from "@/components/ui/SkillIcons";
import { skillsData } from "@/data/skills";

export const Skills = () => (
  <section id="skills" className="road border-t border-line py-20 sm:py-28">
    <div className="shell">
      <h2 className="text-title font-extrabold">Tools I work with</h2>
      <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skillsData.map(({ category, skills }) => (
          <div key={category}>
            <h3 className="text-lg font-bold lg:min-h-14">{category}</h3>
            <ul className="mt-4 grid gap-3">
              {skills.map(({ name }) => (
                <li key={name} className="flex items-center gap-3 text-soft">
                  <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center">
                    <SkillIcon name={name} className="h-5 w-5" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
