import { personalInfo, socialLinks } from "@/lib/data";
import SocialIcon from "./SocialIcon";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="section-container py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <SocialIcon
                key={link.name}
                type={link.icon}
                url={link.url}
                label={link.name}
                size="sm"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
