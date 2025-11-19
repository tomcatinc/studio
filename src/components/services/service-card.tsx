import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Service } from '@/lib/data';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type ServiceCardProps = {
  service: Service;
  image: ImagePlaceholder;
};

export function ServiceCard({ service, image }: ServiceCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          {image ? (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="rounded-t-lg object-cover"
              data-ai-hint={image.imageHint}
            />
          ) : (
            <div className="h-full w-full rounded-t-lg bg-muted"></div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 text-xl font-headline">
          {service.name}
        </CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <div className="text-lg font-semibold">
          ~ ${service.estimatedCost.toLocaleString()}
        </div>
        <Button>Book Now</Button>
      </CardFooter>
    </Card>
  );
}
