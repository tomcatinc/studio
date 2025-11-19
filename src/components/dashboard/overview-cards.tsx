import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Briefcase, Building2, Truck, Users } from 'lucide-react';

const kpiData = [
  {
    title: 'Total Projects',
    value: '42',
    change: '+5 since last month',
    icon: Briefcase,
  },
  {
    title: 'Active Projects',
    value: '12',
    change: '+2 this week',
    icon: Building2,
  },
  {
    title: 'Team Members',
    value: '86',
    change: '3 new hires',
    icon: Users,
  },
  {
    title: 'Resources Available',
    value: '214 Units',
    change: 'Truck #2 in maintenance',
    icon: Truck,
  },
];

export function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((kpi, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
            <kpi.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <p className="text-xs text-muted-foreground">{kpi.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
