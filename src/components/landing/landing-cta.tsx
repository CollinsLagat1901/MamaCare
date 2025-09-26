import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function LandingCTA() {
  return (
    <section className="bg-primary/10 py-16 my-24 sm:my-32">
        <div className="container lg:grid lg:grid-cols-2 place-items-center">
            <div className="lg:col-start-1">
                <h2 className="text-3xl md:text-4xl font-bold ">
                    Join thousands of mothers building a healthier future for their families.
                </h2>
            </div>

            <div className="space-y-4 lg:col-start-2">
                <Button className="w-full md:mr-4 md:w-auto" asChild>
                    <Link href="/registration">Create Free Account</Link>
                </Button>
            </div>
        </div>
    </section>
  );
}
