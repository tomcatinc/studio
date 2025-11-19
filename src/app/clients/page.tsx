import { Header } from '@/components/header';

export default function ClientsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Header title="Clients" />
      <main className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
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
