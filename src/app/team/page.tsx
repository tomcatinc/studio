import { Header } from '@/components/header';

export default function TeamPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Header title="Team" />
      <main className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-2xl font-bold tracking-tight">
            Team Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage your team members and their assignments here.
          </p>
        </div>
      </main>
    </div>
  );
}
