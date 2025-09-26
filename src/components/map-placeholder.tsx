import { MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function MapPlaceholder() {
  return (
    <Card className="h-full w-full">
      <CardContent className="flex h-full flex-col items-center justify-center gap-4 text-center">
        <div className="rounded-full border-4 border-dashed border-muted-foreground/30 p-8">
          <MapPin className="h-16 w-16 text-muted-foreground/50" />
        </div>
        <h2 className="font-headline text-2xl font-semibold text-muted-foreground">
          Map Integration
        </h2>
        <p className="max-w-xs text-muted-foreground">
          Clinic locations and other points of interest will be displayed here. Map integration is pending API key configuration.
        </p>
      </CardContent>
    </Card>
  );
}
