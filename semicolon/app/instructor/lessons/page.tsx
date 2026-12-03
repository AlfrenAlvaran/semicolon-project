import LessonsManager from "@/components/instructor/LessonsManager";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Lessons" description="Write programming lessons and publish them to a course." />
      <LessonsManager />
    </>
  );
}
