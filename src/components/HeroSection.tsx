import { personalInfo, socialLinks } from "@/lib/data";
import SocialIcon from "./SocialIcon";
import { ArrowDown, Download } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--hero-gradient)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-32 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="section-container flex flex-col-reverse lg:flex-row items-center gap-12 pt-20 pb-12">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left animate-fade-in-up">
          <p className="text-primary font-semibold mb-2 text-sm tracking-wide uppercase">
            Hello, I'm
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            {personalInfo.name}
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground font-medium mb-4">
            {personalInfo.title}
          </p>
          <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-md hover:shadow-lg"
            >
              Get In Touch
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-muted transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>

          <div className="flex gap-3 justify-center lg:justify-start">
            {socialLinks.map((link) => (
              <SocialIcon
                key={link.name}
                type={link.icon}
                url={link.url}
                label={link.name}
                size="lg"
              />
            ))}
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex-shrink-0 animate-fade-in">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-50 blur-md group-hover:opacity-75 transition-opacity duration-300" />
            <img
              src={personalInfo.profileImage}
              alt={`Photo of ${personalInfo.name}`}
              width={280}
              height={280}
              className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full object-cover border-4 border-background shadow-xl group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  );
};

export default HeroSection;
