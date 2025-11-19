import { ResourceAllocator } from "@/components/dashboard/resource-allocator";

export default function ResourceManagementPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          AI-Powered Resource Allocation
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Efficiently plan and allocate resources for your construction
          projects using our intelligent tool.
        </p>
      </div>
      <main className="flex-1">
        <ResourceAllocator />
      </main>
    </div>
  );
}
