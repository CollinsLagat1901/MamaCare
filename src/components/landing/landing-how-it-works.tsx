import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Medal, Map, BookUser } from 'lucide-react';

export function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="container text-center py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold ">
        How It{' '}
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Works
        </span>
      </h2>
      <p className="md:w-3/4 mx-auto mt-4 mb-8 text-muted-foreground">
        Get started in 4 simple steps.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <Card className="bg-card">
          <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <BookUser className="h-8 w-8" />
                </div>
                <div>
                    <CardTitle>Step 1: Register</CardTitle>
                    <CardDescription>
                        Register & fill your details
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
        </Card>
        <Card className="bg-card">
          <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Map className="h-8 w-8" />
                </div>
                <div>
                    <CardTitle>Step 2: Get a Plan</CardTitle>
                    <CardDescription>
                        Mama Care creates a smart health plan for you.
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
        </Card>
        <Card className="bg-card">
          <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Medal className="h-8 w-8" />
                </div>
                <div>
                    <CardTitle>Step 3: Get Support</CardTitle>
                    <CardDescription>
                        Get reminders, tips & support daily.
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
        </Card>
        <Card className="bg-card">
          <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Medal className="h-8 w-8" />
                </div>
                <div>
                    <CardTitle>Step 4: Earn Rewards</CardTitle>
                    <CardDescription>
                        Track progress and earn rewards.
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
        </Card>
      </div>
    </section>
  );
}
