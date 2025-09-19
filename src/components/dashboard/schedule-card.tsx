import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock } from 'lucide-react';

const scheduleItems = [
  { time: '10:00 AM', title: 'Aptitude Quiz', description: 'Quantitative & Logical Reasoning' },
  { time: '02:00 PM', title: 'Coding Practice', description: 'Data Structures Challenge on LeetCode' },
  { time: '06:00 PM', title: 'Mock Interview', description: 'Domain: Cloud Engineering' },
];

export function ScheduleCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Calendar className="h-8 w-8 text-primary" />
          <CardTitle>Today's Training Schedule</CardTitle>
        </div>
        <CardDescription>Stay on track with your daily goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {scheduleItems.map((item) => (
            <li key={item.title} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
