import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb } from 'lucide-react';

interface FormResultDisplayProps {
  title: string;
  isLoading: boolean;
  children: React.ReactNode;
}

export function FormResultDisplay({ title, isLoading, children }: FormResultDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        ) : (
          <div className="prose prose-sm prose-invert max-w-none text-card-foreground">
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
