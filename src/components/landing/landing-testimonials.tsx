import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

export function LandingTestimonials() {
  return (
    <section id="testimonials" className="container py-24 sm:py-32">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Trusted by Mothers and Partners
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <Card>
          <CardHeader>
            <CardDescription className="text-lg">
              “Mama Care reminded me of my ANC visits — now I never miss one!”
            </CardDescription>
            <div className="flex items-center gap-4 pt-4">
              <Image
                src="https://picsum.photos/seed/testimonial1/40/40"
                width={40}
                height={40}
                alt="Testimonial 1"
                className="rounded-full"
                data-ai-hint="woman portrait"
              />
              <div>
                <CardTitle>Mary, Nairobi</CardTitle>
              </div>
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="text-lg">
              "The vaccination tracker is a lifesaver. I know exactly when to take my baby for their shots."
            </CardDescription>
            <div className="flex items-center gap-4 pt-4">
              <Image
                src="https://picsum.photos/seed/testimonial2/40/40"
                width={40}
                height={40}
                alt="Testimonial 2"
                className="rounded-full"
                data-ai-hint="woman smiling"
              />
              <div>
                <CardTitle>Asha, Mombasa</CardTitle>
              </div>
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="text-lg">
              "I love the daily nutrition tips. It helps me stay healthy for my baby."
            </CardDescription>
            <div className="flex items-center gap-4 pt-4">
              <Image
                src="https://picsum.photos/seed/testimonial3/40/40"
                width={40}
                height={40}
                alt="Testimonial 3"
                className="rounded-full"
                data-ai-hint="happy woman"
              />
              <div>
                <CardTitle>Fatuma, Garissa</CardTitle>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-2xl font-bold text-muted-foreground">
          Our Partners
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-8 mt-8">
            <Image src="https://picsum.photos/seed/moh/140/70" width={140} height={70} alt="MOH Kenya Logo" data-ai-hint="logo" />
            <Image src="https://picsum.photos/seed/ngo1/140/70" width={140} height={70} alt="Partner NGO 1" data-ai-hint="logo" />
            <Image src="https://picsum.photos/seed/ngo2/140/70" width={140} height={70} alt="Partner NGO 2" data-ai-hint="logo" />
            <Image src="https://picsum.photos/seed/unicef/140/70" width={140} height={70} alt="UNICEF Logo" data-ai-hint="logo" />
        </div>
      </div>
    </section>
  );
}
