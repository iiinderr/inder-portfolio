import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

interface SocialIconProps {
  type: string;
  url: string;
  label: string;
  size?: "sm" | "md" | "lg";
}

const iconMap: Record<string, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  external: ExternalLink,
};

const sizeMap = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

const containerSizeMap = {
  sm: "p-2",
  md: "p-2.5",
  lg: "p-3",
};

const SocialIcon = ({ type, url, label, size = "md" }: SocialIconProps) => {
  const Icon = iconMap[type] || ExternalLink;
  const isEmail = url.startsWith("mailto:");

  return (
    <a
      href={url}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      aria-label={label}
      className={`${containerSizeMap[size]} rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center justify-center`}
    >
      <Icon className={sizeMap[size]} />
    </a>
  );
};

export default SocialIcon;
