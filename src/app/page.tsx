
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Clock, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const values = [
  {
    icon: <CheckCircle className="h-10 w-10 text-primary" />,
    title: 'Quality',
    description:
      'We are committed to delivering the highest standard of workmanship, using premium materials and paying meticulous attention to detail in every project.',
  },
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: 'Time Consciousness',
    description:
      'We respect our clients` time, ensuring all projects are completed on schedule without compromising on quality. Your deadlines are our deadlines.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Good Customer Relations',
    description:
      'We believe in building lasting relationships through open communication, transparency, and a collaborative approach from start to finish.',
  },
];

const projects = [
  {
    title: 'Modern Office Complex',
    description:
      'A state-of-the-art office building featuring sustainable design and cutting-edge amenities.',
    imageUrl: 'https://picsum.photos/seed/201/600/400',
    imageHint: 'modern architecture',
  },
  {
    title: 'Luxury Residential Tower',
    description:
      'An iconic residential high-rise with panoramic city views and premium interior finishes.',
    imageUrl: 'https://picsum.photos/seed/202/600/400',
    imageHint: 'luxury apartment',
  },
  {
    title: 'Historic Bridge Restoration',
    description:
      'The careful restoration of a landmark bridge, preserving its historical integrity while ensuring structural safety.',
    imageUrl: 'https://picsum.photos/seed/203/600/400',
    imageHint: 'historic bridge',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="relative flex h-screen w-full flex-col items-center justify-center bg-background text-center">
        <div className="absolute inset-0 bg-black/50" />
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzYzNTM1MDEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Construction site background"
          fill
          className="-z-10 object-cover"
          data-ai-hint="construction site"
        />
        <div className="z-10 max-w-4xl space-y-6 px-4">
          <h1 className="text-5xl font-bold tracking-tight text-primary-foreground md:text-7xl">
            RG Construction
          </h1>
          <p className="text-lg text-primary-foreground/90 md:text-xl">
            Building Your Vision, Brick by Brick
          </p>
          <Button asChild size="lg">
            <Link href="/booking">Request a Quote</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <section id="values" className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              The principles that guide every project we undertake.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  {value.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold">{value.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="mt-24 space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Past Work
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              A glimpse into the quality and diversity of our completed
              projects.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.title} className="overflow-hidden">
                <div className="relative h-56 w-full">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={project.imageHint}
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
