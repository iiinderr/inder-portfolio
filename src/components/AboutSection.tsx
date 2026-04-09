import { personalInfo } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            A quick snapshot of who I am and what I do.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <ScrollReveal delay={100} direction="left">
            <div className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] card-hover text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">Experience</h3>
              <p className="text-muted-foreground text-sm">
                {personalInfo.yearsOfExperience}+ years of professional development
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200} direction="up">
            <div className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] card-hover text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-accent/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-1">Education</h3>
              <p className="text-muted-foreground text-sm">{personalInfo.education}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300} direction="right">
            <div className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] card-hover text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">Certifications</h3>
              <p className="text-muted-foreground text-sm">
                {personalInfo.certifications.join(", ")}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="scale">
          <div className="bg-card rounded-xl p-8 shadow-[var(--card-shadow)] max-w-3xl mx-auto">
            <p className="text-muted-foreground leading-relaxed">{personalInfo.bio}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AboutSection;
