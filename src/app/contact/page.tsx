import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Container, PageHeader } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: GithubIcon, label: "GitHub", value: `@${site.githubUsername}`, href: site.github },
  { icon: LinkedinIcon, label: "LinkedIn", value: "Connect with me", href: site.linkedin },
  { icon: MapPin, label: "Location", value: site.location },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's work together."
        description="Have an internship, a solar or electrical job, a web project, or just want to say hello? Send me a message."
      />

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <div className="space-y-4">
              {channels.map((c) => {
                const content = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-electric">
                      <c.icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-widest text-gold">{c.label}</p>
                      <p className="truncate font-medium">{c.value}</p>
                    </div>
                  </>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-electric/60 hover:glow-electric"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
                    {content}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
