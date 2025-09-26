'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getRiskAssessment } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useEffect, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldCheck, HeartPulse, ListChecks, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import * as React from 'react';
import * as ProgressPrimitive from "@radix-ui/react-progress";

// Custom Progress component that accepts a custom color via style prop
const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & { indicatorClassName?: string }
>(({ className, value, indicatorClassName, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-3 w-full overflow-hidden rounded-full bg-secondary",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className={cn("h-full w-full flex-1 bg-primary transition-all", indicatorClassName)}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = 'Progress';


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Assessing Risk...
        </>
      ) : (
        <>
          <ShieldCheck className="mr-2 h-4 w-4" />
          Assess Risk
        </>
      )}
    </Button>
  );
}

export default function RiskAssessmentPage() {
  const [state, formAction] = useFormState(getRiskAssessment, undefined);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.error && !state.errors) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  const riskColor = useMemo(() => {
    if (!state?.result) return 'bg-primary';
    const score = state.result.riskScore;
    if (score <= 30) return 'bg-green-500';
    if (score <= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  }, [state?.result]);

  return (
    <div className="container mx-auto max-w-6xl py-8">
      <div className="text-center mb-8">
        <h1 className="font-headline text-3xl font-bold mb-2">
          Pregnancy Risk Scoring Assistant
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          This AI-powered tool helps identify potential risks based on patient information. It is intended for assistance and not as a substitute for professional medical advice.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <form action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
              <CardDescription>
                Provide as much detail as possible for an accurate assessment.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="patientHistory">Patient History</Label>
                <Textarea id="patientHistory" name="patientHistory" placeholder="e.g., Previous pregnancies, health conditions, allergies..." className="min-h-24" />
                {state?.errors?.patientHistory && <p className="text-sm text-destructive mt-1">{state.errors.patientHistory[0]}</p>}
              </div>
              <div>
                <Label htmlFor="currentSymptoms">Current Symptoms</Label>
                <Textarea id="currentSymptoms" name="currentSymptoms" placeholder="e.g., Headaches, swelling, fatigue..." className="min-h-24" />
                 {state?.errors?.currentSymptoms && <p className="text-sm text-destructive mt-1">{state.errors.currentSymptoms[0]}</p>}
              </div>
              <div>
                <Label htmlFor="lifestyleFactors">Lifestyle Factors</Label>
                <Textarea id="lifestyleFactors" name="lifestyleFactors" placeholder="e.g., Diet, exercise, smoking habits..." className="min-h-24" />
                 {state?.errors?.lifestyleFactors && <p className="text-sm text-destructive mt-1">{state.errors.lifestyleFactors[0]}</p>}
              </div>
              <div>
                <Label htmlFor="relevantTests">Relevant Test Results</Label>
                <Textarea id="relevantTests" name="relevantTests" placeholder="e.g., Blood pressure, glucose levels, ultrasound results..." className="min-h-24" />
                 {state?.errors?.relevantTests && <p className="text-sm text-destructive mt-1">{state.errors.relevantTests[0]}</p>}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>

        <div className="sticky top-24">
          <Card className={cn("transition-all", !state?.result && "bg-muted/30")}>
            <CardHeader>
              <CardTitle>Assessment Results</CardTitle>
              <CardDescription>The AI-generated risk assessment will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
              {state?.result ? (
                <div className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium">Risk Score</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Progress value={state.result.riskScore} indicatorClassName={riskColor} />
                      <span className="text-xl font-bold">{state.result.riskScore}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2"><HeartPulse className="h-5 w-5 text-primary" />Key Risk Factors</h3>
                    <p className="text-sm text-muted-foreground bg-accent/30 p-3 rounded-md">{state.result.riskFactors}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2"><ListChecks className="h-5 w-5 text-primary" />Recommendations</h3>
                    <p className="text-sm text-muted-foreground bg-accent/30 p-3 rounded-md">{state.result.recommendations}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Activity className="mx-auto h-12 w-12" />
                  <p className="mt-4">Results will be shown here after assessment.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number
  }
}
