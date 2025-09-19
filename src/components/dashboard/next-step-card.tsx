import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, ArrowRight } from 'lucide-react';

export function NextStepCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Lightbulb className="h-8 w-8 text-primary" />
          <CardTitle>Your Next Step</CardTitle>
        </div>
        <CardDescription>The next micro-skill to boost your profile.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <h4 className="font-semibold text-lg">Learn Prompt Engineering</h4>
        <p className="text-muted-foreground text-sm">
          With a 30% increase in hiring for GenAI Engineers at Infosys, adding this skill can significantly improve your chances.
        </p>
        <Button className="w-full">
          Start Learning <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
