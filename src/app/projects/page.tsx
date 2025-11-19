
import { ProjectsTable } from "@/components/dashboard/projects-table";

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
       <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Projects</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          An overview of all ongoing and upcoming projects.
        </p>
      </div>
      <main className="flex flex-1 flex-col gap-8 rounded-lg border bg-card p-8 shadow-sm">
        <ProjectsTable />
      </main>
    </div>
  );
}
