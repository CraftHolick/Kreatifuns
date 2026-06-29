import { redirect } from "next/navigation";
import { projects, services } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

/**
 * /work/[slug] is a legacy route.
 *
 * Services  → redirect to /services/[slug]
 * Projects  → redirect to /portfolio/[slug]
 * Unknown   → redirect to /work
 */
export default async function WorkSlugRedirectPage({ params }: Props) {
  const { slug } = await params;

  // Is it a service slug?
  const service = services.find((s) => s.slug === slug);
  if (service) {
    redirect(`/services/${slug}`);
  }

  // Is it a project slug?
  const project = projects.find((p) => p.slug === slug);
  if (project) {
    redirect(`/portfolio/${slug}`);
  }

  // Unknown — send back to /work
  redirect("/work");
}
