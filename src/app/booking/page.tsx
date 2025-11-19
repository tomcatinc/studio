import { BookingForm } from '@/components/booking-form';

export default function BookingPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Book a Consultation
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Let's discuss your next project. Fill out the form below, and our
          team will get in touch with you to schedule a detailed consultation.
        </p>
      </div>
      <main className="flex flex-1 items-center justify-center">
        <BookingForm />
      </main>
    </div>
  );
}
