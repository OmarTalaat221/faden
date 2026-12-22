import RevealImage from "@/components/common/reveal-image";
import Container from "@/components/layout/container";
import ButtonLink from "@/components/ui/button-link";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import ProjectStatus from "@/components/common/project-status";
import { getTranslations } from "next-intl/server";

export default async function ProjectsSection({ projects = [] }) {
  const t = await getTranslations("home.projects");

  return (
    <section data-preview-anchor="projects"
      id="projects"
      className="relative overflow-hidden bg-white py-10 sm:py-14 lg:py-16"
      aria-labelledby="projects-heading"
    >
      <Container>
        {/* Header */}
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--brand-primary)] sm:text-[16px]">
              {t("eyebrow")}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-lg font-normal leading-relaxed text-[var(--muted-foreground)] sm:text-xl md:text-[22px] lg:text-2xl xl:text-[24px]"
            >
              {t("heading")}
            </h2>
          </div>
          <div className="shrink-0">
            <ButtonLink
              href="/projects"
              variant="outline"
              className="border-[var(--brand-primary)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
            >
              {t("viewDetails")}
            </ButtonLink>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={project.slug ? `/projects/${project.slug}` : "/projects"}
              className="group flex flex-col rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-primary)]"
            >
              <RevealImage
                delay={index * 150}
                className="aspect-[4/3] w-full overflow-hidden rounded-[6px]"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </RevealImage>
              <h3 className="mt-5 text-base font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--brand-primary)] sm:text-lg lg:text-xl">
                {project.title}
              </h3>
              <div className="mt-2 flex items-center justify-between gap-3 text-sm sm:text-[15px]">
                <p className="min-w-0 truncate text-[var(--muted-foreground)]">
                  {project.category}
                </p>
                <ProjectStatus status={project.status} />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
