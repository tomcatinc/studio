export default function BookingPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Book a Consultation
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Let's discuss your next project. Fill out the form below to get started.
        </p>
      </div>
      <main className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm min-h-[40vh] p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <h3 className="text-2xl font-bold tracking-tight">
            Consultation Form
          </h3>
          <p className="text-sm text-muted-foreground">
            This is where your booking form for new construction arrangements will go.
          </p>
        </div>
      </main>
    </div>
  );
}
