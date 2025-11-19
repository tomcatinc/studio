import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Header title="About ConstructBook" />
      <main className="flex flex-1 flex-col gap-8 rounded-lg border border-dashed bg-card p-8 shadow-sm">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">
              Building the Future, Restoring the Past
            </h2>
            <p className="text-muted-foreground">
              ConstructBook has been a leader in the construction industry for
              over 25 years. We specialize in both innovative new builds and
              the careful restoration of historic properties. Our commitment to
              quality, safety, and sustainability is the foundation of every
              project we undertake.
            </p>
            <p className="text-muted-foreground">
              Our team of expert architects, engineers, and project managers
              work collaboratively to bring your vision to life. We leverage
              cutting-edge technology and time-tested techniques to deliver
              exceptional results on time and within budget.
            </p>
            <Button asChild size="lg">
              <Link href="/booking">Book a Consultation</Link>
            </Button>
          </div>
          <div className="relative h-64 min-h-[300px] w-full rounded-lg">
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
