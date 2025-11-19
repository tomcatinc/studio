
export default function ClientsPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <main className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm min-h-[60vh]">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-2xl font-bold tracking-tight">
            Client Portal
          </h3>
          <p className="text-sm text-muted-foreground">
            Information about your clients and their projects will be shown here.
          </p>
        </div>
      </main>
    </div>
  );
}
