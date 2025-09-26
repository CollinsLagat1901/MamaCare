import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { alerts, mothers } from '@/lib/data';
import type { Mother } from '@/lib/types';
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CheckCircle,
  Lightbulb,
  Users,
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const riskVariantMap = {
  Low: 'default',
  Medium: 'secondary',
  High: 'destructive',
} as const;

export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 xl:col-span-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Assigned Mothers
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125</div>
            <p className="text-xs text-muted-foreground">
              +5 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Alerts
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">5</div>
            <p className="text-xs text-muted-foreground">
              +2 new high-risk alerts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Outreach Activity
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground">
              of scheduled visits completed this week
            </p>
          </CardContent>
        </Card>
        <Card className="xl:col-span-3 bg-accent border-primary/50">
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              AI Action of the Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">Remember to drink at least 2 liters of water today to stay hydrated.</p>
          </CardContent>
        </Card>
      </div>

      <Card className="xl:col-span-2">
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Assigned Mothers</CardTitle>
            <CardDescription>
              Mothers currently under your care.
            </CardDescription>
          </div>
          <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="#">
              View All
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mother</TableHead>
                <TableHead className="hidden sm:table-cell">
                  Risk
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  Due Date
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mothers.map((mother: Mother) => (
                <TableRow key={mother.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage src={mother.avatarUrl} alt={mother.name} />
                        <AvatarFallback>{mother.avatarFallback}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{mother.name}</div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant={riskVariantMap[mother.riskLevel]}
                      className="capitalize"
                    >
                      {mother.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(mother.dueDate, 'PPP')}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Confirm Outreach
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>
            High-priority notifications needing your attention.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-4">
              <div
                className={cn('rounded-full p-2', {
                  'bg-destructive/10 text-destructive': alert.riskLevel === 'High',
                  'bg-secondary text-secondary-foreground': alert.riskLevel === 'Medium',
                  'bg-primary/10 text-primary': alert.riskLevel === 'Low',
                })}
              >
                <AlertCircle className="h-5 w-5" />
              </div>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  {alert.motherName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {alert.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(alert.date, 'PP')}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
