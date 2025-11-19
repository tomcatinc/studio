import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <main className="flex flex-1 flex-col gap-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-6">
             <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About RG Construction
            </h1>
            <h2 className="text-3xl font-bold tracking-tight">
              Building the Future, Restoring the Past
            </h2>
            <p className="text-lg text-muted-foreground">
              RG Construction has been a leader in the construction industry for
              over 25 years. We specialize in both innovative new builds and
              the careful restoration of historic properties. Our commitment to
              quality, safety, and sustainability is the foundation of every
              project we undertake.
            </p>
            <p className="text-lg text-muted-foreground">
              Our team of expert architects, engineers, and project managers
              work collaboratively to bring your vision to life. We leverage
              cutting-edge technology and time-tested techniques to deliver
              exceptional results on time and within budget.
            </p>
            <Button asChild size="lg">
              <Link href="/booking">Book a Consultation</Link>
            </Button>
          </div>
          <div className="relative h-80 min-h-[400px] w-full rounded-lg shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzYzNTM1MDEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Team of construction workers"
              fill
              className="rounded-lg object-cover"
              data-ai-hint="construction workers"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
