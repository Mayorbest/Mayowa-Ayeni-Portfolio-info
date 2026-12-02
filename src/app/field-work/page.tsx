import type { Metadata } from "next";
import PhotoGallery from "@/components/PhotoGallery";
import Reveal from "@/components/Reveal";
import VideoCard from "@/components/VideoCard";
import { Container, PageHeader, SectionHeading } from "@/components/ui";
import { fieldPhotos, fieldVideos } from "@/data/media";

export const metadata: Metadata = { title: "Field Work" };

export default function FieldWorkPage() {
  const solarCount = fieldPhotos.filter((p) => p.category === "Solar").length;
  const electricalCount = fieldPhotos.filter((p) => p.category === "Electrical").length;

  return (
    <>
      <PageHeader
        eyebrow="Field work"
        title="Electrical & solar, on site."
        description="Photos and videos from real installations: rooftop solar, inverter and battery setups, and building wiring. Tap any photo to view it full screen."
      />

      <section className="py-16">
        <Container>
          <div className="mb-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {[
              { value: fieldPhotos.length, label: "Photos" },
              { value: solarCount, label: "Solar jobs" },
              { value: electricalCount, label: "Electrical jobs" },
            ].map((s) => (
              <div key={s.label} className="bg-surface p-5 text-center">
                <p className="font-display text-3xl font-bold text-gold">{s.value}</p>
                <p className="text-xs text-muted sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>

          <PhotoGallery items={fieldPhotos} filters={["Solar", "Electrical"]} />
        </Container>
      </section>

      {/* Videos appear here as soon as you add them in src/data/media.ts */}
      {fieldVideos.length > 0 && (
        <section className="border-t border-line bg-surface/40 py-16">
          <Container>
            <Reveal>
              <SectionHeading eyebrow="Videos" title="Watch the work" />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {fieldVideos.map((v) => (
                <VideoCard key={v.title} video={v} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
