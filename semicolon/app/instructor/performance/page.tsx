import PerformanceView from "@/components/instructor/PerformanceView";
import { PageHeader } from "@/components/admin/ui";

export default function Page() {
  return (
    <>
      <PageHeader title="Performance" description="See how each class and each student is doing." />
      <PerformanceView />
    </>
  );
}
