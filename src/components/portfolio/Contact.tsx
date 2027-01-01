import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { profile } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

type Field = "name" | "email" | "subject" | "message";
const empty: Record<Field, string> = { name: "", email: "", subject: "", message: "" };

const fieldClass =
  "h-12 rounded-xl border-input bg-secondary/40 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive";

const contactRows = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/tejasri-dasari-a653a1321",
    href: profile.linkedin,
  },
  { icon: Github, label: "GitHub", value: "github.com/tejasridasari63-eng", href: profile.github },
];

export function Contact() {
  const [values, setValues] = useState(empty);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setStatus("success");
        setValues(empty);
        toast.success("Message received", { description: "Thank you for reaching out." });
      } else {
        setStatus("error");
        toast.error("Your message could not be sent. Please try again.");
      }
    },
    onError: () => {
      setStatus("error");
      toast.error("Your message could not be sent. Please try again.");
    },
  });

  const update = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
    if (status !== "idle") setStatus("idle");
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse({ ...values, website });
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "subject" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      setStatus("idle");
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's Connect"
      description="I'm always interested in learning, collaborating and exploring opportunities in software development and emerging technologies. Feel free to connect with me!"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <Reveal>
          <ul className="space-y-4">
            {contactRows.map((row) => {
              const inner = (
                <>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-soft text-cyan">
                    <row.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {row.label}
                    </span>
                    <span className="block truncate font-medium text-foreground">{row.value}</span>
                  </span>
                </>
              );
              const cls = "glass flex items-center gap-4 rounded-2xl p-4";
              return (
                <li key={row.label}>
                  {row.href ? (
                    <a
                      href={row.href}
                      {...(row.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`${cls} glass-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="contact-name" className="mb-2 block text-foreground">
                  Your Name
                </Label>
                <Input
                  {...fieldProps("name")}
                  autoComplete="name"
                  maxLength={100}
                  placeholder="Jane Doe"
                  className={fieldClass}
                  onChange={(e) => update("name", e.target.value)}
                />
                {errorText("name")}
              </div>
              <div>
                <Label htmlFor="contact-email" className="mb-2 block text-foreground">
                  Your Email
                </Label>
                <Input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  placeholder="jane@company.com"
                  className={fieldClass}
                  onChange={(e) => update("email", e.target.value)}
                />
                {errorText("email")}
              </div>
            </div>
            <div className="mt-5">
              <Label htmlFor="contact-subject" className="mb-2 block text-foreground">
                Subject
              </Label>
              <Input
                {...fieldProps("subject")}
                maxLength={150}
                placeholder="What would you like to talk about?"
                className={fieldClass}
                onChange={(e) => update("subject", e.target.value)}
              />
              {errorText("subject")}
            </div>
            <div className="mt-5">
              <Label htmlFor="contact-message" className="mb-2 block text-foreground">
                Message
              </Label>
              <Textarea
                {...fieldProps("message")}
                rows={6}
                maxLength={2000}
                placeholder="Write your message here..."
                className={`${fieldClass} h-auto min-h-36 resize-y py-3`}
                onChange={(e) => update("message", e.target.value)}
              />
              {errorText("message")}
            </div>

            {/* Hidden from people; bots tend to fill it. */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 text-base font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending...
                </>
              ) : (
                <>
                  <Send className="size-4" aria-hidden="true" /> Send Message
                </>
              )}
            </button>

            <div aria-live="polite" className="mt-5">
              {status === "success" ? (
                <p className="flex items-start gap-3 rounded-xl border border-cyan/40 bg-cyan/10 p-4 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cyan" aria-hidden="true" />
                  Your message has been received. Thank you for reaching out!
                </p>
              ) : null}
              {status === "error" ? (
                <p className="flex items-start gap-3 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-foreground">
                  <AlertCircle
                    className="mt-0.5 size-5 shrink-0 text-destructive"
                    aria-hidden="true"
                  />
                  <span>
                    Your message could not be sent. Please try again, or email{" "}
                    <a className="underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                    .
                  </span>
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
