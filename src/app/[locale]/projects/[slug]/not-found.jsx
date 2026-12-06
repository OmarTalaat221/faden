import { Link } from "@/i18n/navigation";
import Container from "@/components/layout/container";

export default function ProjectNotFound() {
  return (
    <section className="flex min-h-[calc(70vh/var(--page-zoom))] items-center justify-center py-14">
      <Container className="text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-[var(--brand-primary)]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[var(--foreground)] sm:text-4xl md:text-5xl">
          Project Not Found
        </h1>
        <p className="mt-4 text-base text-[var(--muted-foreground)] sm:text-lg">
          The project you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>
        <Link
          href="/projects"
          className="mt-8 inline-flex items-center rounded-md bg-[var(--brand-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)]"
        >
          Back to Projects
        </Link>
      </Container>
    </section>
  );
}
