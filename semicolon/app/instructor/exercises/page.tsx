import ExercisesManager from "@/components/instructor/ExercisesManager";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Exercises and test cases" description="Create coding exercises and set the test cases that grade them. Hidden tests are not shown to students." />
      <ExercisesManager />
    </>
  );
}
