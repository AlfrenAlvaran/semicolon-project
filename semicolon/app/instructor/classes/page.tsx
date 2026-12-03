import { PageHeader } from "@/components/admin/ui"
import ClassesManager from "@/components/instructor/ClassesManager"

const Classes = () => {
  return (
    <>
        <PageHeader 
            title="Classes"
            description="Create classes, share the join code with students, and manage who is enrolled."
        />

        <ClassesManager />
    </>
  )
}

export default Classes
