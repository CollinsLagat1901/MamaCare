'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateMessage } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2, Lightbulb } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Message
        </>
      )}
    </Button>
  );
}

export default function MessagesPage() {
  const [state, formAction] = useFormState(generateMessage, undefined);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <div className="container mx-auto max-w-3xl py-8">
      <h1 className="font-headline text-3xl font-bold mb-2">
        Health Message Generator
      </h1>
      <p className="text-muted-foreground mb-8">
        Use AI to create simple, patient-friendly health messages in English or Swahili.
      </p>

      <div className="grid gap-8">
        <form action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle>Message Details</CardTitle>
              <CardDescription>
                Enter a topic and choose a language for the health message.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="topic">Health Topic</Label>
                <Input
                  id="topic"
                  name="topic"
                  placeholder="e.g., Importance of hydration"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label>Language</Label>
                <RadioGroup
                  defaultValue="en"
                  className="flex gap-4"
                  name="language"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="en" id="en" />
                    <Label htmlFor="en">English</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sw" id="sw" />
                    <Label htmlFor="sw">Swahili</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>

        {state?.message && (
          <Card className="bg-accent/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="text-primary" />
                Generated Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">{state.message}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
