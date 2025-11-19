import { Header } from '@/components/header';
import { ServiceCard } from '@/components/services/service-card';
import { services } from '@/lib/data';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function BookingPage() {
  const imageMap = PlaceHolderImages.reduce((acc, img) => {
    acc[img.id] = img;
    return acc;
  }, {} as Record<string, ImagePlaceholder>);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Header title="Book Our Services" />
      <main className="grid flex-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            image={imageMap[service.imageId]}
          />
        ))}
      </main>
    </div>
  );
}
