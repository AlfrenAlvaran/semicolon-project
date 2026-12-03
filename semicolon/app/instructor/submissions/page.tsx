import SubmissionsReview from "@/components/instructor/SubmissionsReview";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Submissions" description="Monitor what students have submitted, give feedback, and grade by hand when needed." />
      <SubmissionsReview />
    </>
  );
}
