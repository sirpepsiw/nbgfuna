import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { EmployeeProfile } from "@/components/team/EmployeeProfile";
import { Reveal } from "@/components/ui/Reveal";
import { getTeamIndex, getTeamMember, getTeamNeighbors, team } from "@/lib/team";
import { site } from "@/lib/site";

type EmployeePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return team.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: EmployeePageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    return { title: "Perfil no encontrado" };
  }

  return {
    title: member.name,
    description: `${member.role}. ${member.bio}`,
    alternates: { canonical: `/equipo/${member.slug}` },
    openGraph: {
      type: "profile",
      firstName: member.firstName,
      lastName: member.lastName,
      title: member.name,
      description: `${member.role}. ${member.bio}`,
      url: `/equipo/${member.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: member.name,
      description: `${member.role}. ${member.bio}`,
    },
  };
}

export default async function EmployeePage({ params }: EmployeePageProps) {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) notFound();

  const { prev, next } = getTeamNeighbors(slug);
  const index = getTeamIndex(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    givenName: member.firstName,
    familyName: member.lastName,
    jobTitle: member.role,
    description: member.bio,
    image: `${site.url}${member.photo}`,
    url: `${site.url}/equipo/${member.slug}`,
    worksFor: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="team-profile-page">
        <div className="container-x">
          <Reveal>
            <nav aria-label="Ruta de navegación" className="flex items-center gap-2 pb-8 pt-10 sm:pt-14">
              <Link href="/#equipo" className="link-arrow">
                <ArrowLeft size={15} weight="bold" aria-hidden="true" />
                Volver al equipo
              </Link>
            </nav>
          </Reveal>

          <Reveal delay={80} className="team-profile-stage">
            <EmployeeProfile
              member={member}
              index={index}
              total={team.length}
              prev={prev}
              next={next}
              variant="page"
              titleId="team-page-name"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
