import { useState, type FormEvent } from "react";
import { personalInfo, socialLinks } from "@/lib/data";
import ScrollReveal from "./ScrollReveal";
import SocialIcon from "./SocialIcon";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";
type FeedbackEntry = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  emailDelivered: boolean;
};

const FEEDBACK_STORAGE_KEY = "portfolio_feedback_entries";

const readStoredFeedback = (): FeedbackEntry[] => {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FeedbackEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.length < 10) errs.message = "Message must be at least 10 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitError("");
    setStatus("loading");
    try {
      const entry: FeedbackEntry = {
        id: crypto.randomUUID(),
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        createdAt: new Date().toISOString(),
        emailDelivered: false,
      };

      const response = await fetch(
        "https://formsubmit.co/ajax/gaggisingh5678@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            _subject: `New Portfolio Message: ${form.subject.trim()}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const storedEntries = readStoredFeedback();
      window.localStorage.setItem(
        FEEDBACK_STORAGE_KEY,
        JSON.stringify([{ ...entry, emailDelivered: true }, ...storedEntries])
      );

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      console.error("Email send failed:", error);
      const fallbackEntry: FeedbackEntry = {
        id: crypto.randomUUID(),
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        createdAt: new Date().toISOString(),
        emailDelivered: false,
      };
      const storedEntries = readStoredFeedback();
      window.localStorage.setItem(
        FEEDBACK_STORAGE_KEY,
        JSON.stringify([fallbackEntry, ...storedEntries])
      );
      setStatus("error");
      setSubmitError(
        "Email could not be delivered right now, but feedback was saved locally in this browser."
      );
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClasses = (field: string) =>
    `w-full px-4 py-3 rounded-lg bg-secondary border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors text-sm ${
      errors[field] ? "border-destructive" : "border-border"
    }`;

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Have a question or want to work together? Drop me a message!
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Connect section */}
          <ScrollReveal className="lg:col-span-2" direction="left">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Connect With Me</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Feel free to reach out through any of these channels. I'm always open to new opportunities and collaborations.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="p-2 rounded-lg bg-primary/10">
                    <Send className="w-4 h-4 text-primary" />
                  </span>
                  {personalInfo.email}
                </a>
              </div>

              <div className="flex gap-3 pt-2">
                {socialLinks.map((link) => (
                  <SocialIcon
                    key={link.name}
                    type={link.icon}
                    url={link.url}
                    label={link.name}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal className="lg:col-span-3" delay={150} direction="right">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    className={inputClasses("name")}
                    aria-label="Your Name"
                  />
                  {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    className={inputClasses("email")}
                    aria-label="Email Address"
                  />
                  {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: "" });
                  }}
                  className={inputClasses("subject")}
                  aria-label="Subject"
                />
                {errors.subject && <p className="text-destructive text-xs mt-1">{errors.subject}</p>}
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: "" });
                  }}
                  className={`${inputClasses("message")} resize-none`}
                  aria-label="Your Message"
                />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="flex items-center gap-2 text-accent text-sm animate-fade-in">
                  <CheckCircle className="w-4 h-4" />
                  Message received successfully! Thanks for reaching out.
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2 text-destructive text-sm animate-fade-in">
                  <AlertCircle className="w-4 h-4" />
                  {submitError || "Something went wrong. Please try again."}
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
