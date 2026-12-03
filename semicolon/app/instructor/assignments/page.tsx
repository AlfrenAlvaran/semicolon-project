import AssignmentsManager from "@/components/instructor/AssignmentsManager";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Assignments" description="Give exercises and assessments to a class with a due date." />
      <AssignmentsManager />
    </>
  );
}
