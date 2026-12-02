import type { Metadata } from "next";
import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";
import Reveal from "@/components/Reveal";
import { Chip, Container, PageHeader } from "@/components/ui";
import { certifications } from "@/data/media";

export const metadata: Metadata = { title: "Certifications" };

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications"
        title="Proof of the work."
        description="My certificates and fellowships, and what each one taught me or made possible. Tap a certificate to view it full size."
      />

      <section className="py-20">
        <Container className="space-y-16">
          {certifications.map((c, i) => (
            <Reveal key={c.title}>
              <article className="grid items-start gap-8 lg:grid-cols-2">
                {/* Certificate image (tap to enlarge) */}
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="rounded-2xl border border-gold/40 bg-surface p-2 glow-gold">
                    <PhotoGallery items={[{ src: c.image, caption: c.title }]} aspect="aspect-[7/5]" />
                  </div>
                </div>

                {/* What it means */}
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
                      <Award size={22} />
                    </span>
                    <Chip tone="gold">{c.date}</Chip>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold">{c.title}</h2>
                  <p className="mt-1 text-electric">{c.issuer}</p>
                  <p className="mt-5 text-muted">{c.summary}</p>

                  <p className="mt-6 font-semibold">What I achieved</p>
                  <ul className="mt-3 space-y-3">
                    {c.achievements.map((a) => (
                      <li key={a} className="flex gap-3 text-sm text-muted">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-gold" />
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.skills.map((s) => (
                      <Chip key={s} tone="electric">
                        {s}
                      </Chip>
                    ))}
                  </div>

                  {c.credentialUrl && (
                    <a
                      href={c.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-electric hover:underline"
                    >
                      Verify credential <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>
    </>
  );
}
