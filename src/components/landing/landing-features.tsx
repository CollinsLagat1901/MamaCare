import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  CalendarDays,
  HeartPulse,
  Hospital,
  Apple,
  ShieldCheck,
  Bot,
} from 'lucide-react';

interface FeatureProps {
  icon: JSX.Element;
  title: string;
  description: string;
}

const features: FeatureProps[] = [
  {
    icon: <CalendarDays />,
    title: 'ANC Tracker',
    description: 'Get reminders and track all your antenatal visits.',
  },
  {
    icon: <ShieldCheck />,
    title: 'Vaccination Schedule',
    description: 'Never miss your baby’s next vaccine.',
  },
  {
    icon: <Apple />,
    title: 'Nutrition Tips',
    description: 'Daily guidance on healthy meals.',
  },
  {
    icon: <Bot />,
    title: 'AI Assistant (MamaBot)',
    description: 'Ask questions and get instant, trusted answers.',
  },
  {
    icon: <Hospital />,
    title: 'Clinic Finder',
    description: 'Find the nearest SHA-approved hospital.',
  },
  {
    icon: <HeartPulse />,
    title: 'Emergency Button',
    description: 'Quick access to help when it matters most.',
  },
];

export function LandingFeatures() {
  return (
    <section id="features" className="container py-24 sm:py-32 space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center">
        Why Mama Care?
      </h2>

      <div className="flex flex-wrap md:justify-center gap-4">
        <div className="flex-1 md:flex-initial">
          <Card className="bg-destructive/10 border-destructive text-center p-4">
            <CardHeader>
              <CardTitle>Missed ANC visits → Risky pregnancies</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <div className="flex-1 md:flex-initial">
          <Card className="bg-destructive/10 border-destructive text-center p-4">
            <CardHeader>
              <CardTitle>Missed vaccinations → Child illness</CardTitle>
            </CardHeader>
          </Card>
        </div>
        <div className="flex-1 md:flex-initial">
          <Card className="bg-destructive/10 border-destructive text-center p-4">
            <CardHeader>
              <CardTitle>Misinformation → Unsafe decisions</CardTitle>
            </CardHeader>
          </Card>
        </div>
      </div>
      <p className="md:w-3/4 mx-auto text-muted-foreground text-xl md:text-center">
        Mama Care solves these challenges with smart reminders, verified education, and personalized guidance.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map(({ icon, title, description }: FeatureProps) => (
          <Card key={title}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-4">
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </div>
                <div className="text-primary">{icon}</div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
