import CoursesManager from "@/components/instructor/CoursesManager";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Courses" description="Create and manage the courses your classes follow. Publish a course when it is ready." />
      <CoursesManager />
    </>
  );
}
