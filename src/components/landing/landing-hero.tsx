import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export function LandingHero() {
  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Your Digital Companion
            </span>{' '}
            for a Healthy Motherhood Journey
          </h1>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Mama Care helps mothers track pregnancy, ANC visits, baby vaccinations, nutrition, and get AI-powered health support — all in one simple web app.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3" asChild>
            <Link href="/registration">Get Started</Link>
          </Button>

          <Button
            variant="outline"
            className="w-full md:w-1/3"
            asChild
          >
            <Link href="#features">Learn More</Link>
          </Button>
        </div>
      </div>

      <div className="z-10">
        <Image
          src="https://picsum.photos/seed/mama-care-hero/600/400"
          width={600}
          height={400}
          className="rounded-lg"
          alt="Happy mother with her baby"
          data-ai-hint="mother baby phone"
        />
      </div>

      <div className="shadow"></div>
    </section>
  );
}
