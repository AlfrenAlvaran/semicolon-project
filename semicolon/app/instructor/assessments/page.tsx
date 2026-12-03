import AssessmentsManager from "@/components/instructor/AssessmentsManager";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Quizzes and assessments" description="Build quizzes from questions, or coding assessments from your exercises." />
      <AssessmentsManager />
    </>
  );
}
