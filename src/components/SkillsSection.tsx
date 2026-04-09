import { skillCategories } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Technologies I work with on a daily basis.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, ci) => (
            <ScrollReveal key={category.name} delay={ci * 150} direction={ci === 0 ? "left" : ci === 2 ? "right" : "up"}>
              <div className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] card-hover">
                <h3 className="font-semibold text-lg mb-4 text-primary">
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
