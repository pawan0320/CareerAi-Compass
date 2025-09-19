import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Rss } from 'lucide-react';

const newsItems = [
  {
    title: 'Infosys increases hiring for GenAI Engineers by 30%',
    category: 'Hiring Update',
    variant: 'default',
  },
  {
    title: 'Tech Breakthrough: New framework for quantum ML announced',
    category: 'Tech News',
    variant: 'secondary',
  },
  {
    title: 'Campus Placement season to start earlier this year',
    category: 'Campus News',
    variant: 'outline',
  },
  {
    title: 'Trending Skill: Prompt Engineering sees 200% growth in demand',
    category: 'Skills',
    variant: 'destructive',
  },
];

export function NewsFeedCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Rss className="h-8 w-8 text-primary" />
          <CardTitle>Personalized Career Newsfeed</CardTitle>
        </div>
        <CardDescription>Real-time updates relevant to your career path.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {newsItems.map((item) => (
            <li key={item.title} className="flex items-start gap-4">
              <div>
                <p className="font-semibold">{item.title}</p>
                <Badge variant={item.variant as any} className="mt-1">{item.category}</Badge>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
