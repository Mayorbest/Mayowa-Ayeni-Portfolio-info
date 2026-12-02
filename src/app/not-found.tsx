import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-circuit absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
        <p className="font-mono text-sm text-electric">{"// error 404"}</p>
        <h1 className="mt-3 font-display text-7xl font-bold">
          <span className="text-gradient-royal">Open circuit</span>
        </h1>
        <p className="mt-5 text-muted">The page you&apos;re looking for isn&apos;t connected to anything. Let&apos;s get you back.</p>
        <Button href="/" className="mt-8">
          <ArrowLeft size={16} /> Back to home
        </Button>
      </div>
    </section>
  );
}
