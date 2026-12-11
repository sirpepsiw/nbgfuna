import { Suspense } from "react";
import { notFound } from "next/navigation";
import { EmployeeModal } from "@/components/team/EmployeeModal";
import { getTeamIndex, getTeamMember, getTeamNeighbors, team } from "@/lib/team";

type EmployeeModalPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return team.map((member) => ({ slug: member.slug }));
}

export default function InterceptedEmployeePage({ params }: EmployeeModalPageProps) {
  return (
    <Suspense fallback={null}>
      <InterceptedEmployeeContent params={params} />
    </Suspense>
  );
}

async function InterceptedEmployeeContent({ params }: EmployeeModalPageProps) {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) notFound();

  const { prev, next } = getTeamNeighbors(slug);

  return (
    <EmployeeModal
      member={member}
      index={getTeamIndex(slug)}
      total={team.length}
      prev={prev}
      next={next}
    />
  );
}
