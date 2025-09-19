'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { skill: 'Python', demand: 85, fill: 'var(--color-python)' },
  { skill: 'React', demand: 92, fill: 'var(--color-react)' },
  { skill: 'GenAI', demand: 78, fill: 'var(--color-genai)' },
  { skill: 'SQL', demand: 88, fill: 'var(--color-sql)' },
  { skill: 'PowerBI', demand: 70, fill: 'var(--color-powerbi)' },
  { skill: 'Node.js', demand: 81, fill: 'var(--color-nodejs)' },
];

const chartConfig = {
  demand: {
    label: 'Demand Score',
    color: 'hsl(var(--primary))',
  },
  python: { label: "Python", color: "hsl(var(--chart-1))" },
  react: { label: "React", color: "hsl(var(--chart-2))" },
  genai: { label: "GenAI", color: "hsl(var(--chart-3))" },
  sql: { label: "SQL", color: "hsl(var(--chart-4))" },
  powerbi: { label: "PowerBI", color: "hsl(var(--chart-5))" },
  nodejs: { label: "Node.js", color: "hsl(var(--chart-1))" },
};

export function JobMarketCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <TrendingUp className="h-8 w-8 text-primary" />
          <CardTitle>Job Market Radar</CardTitle>
        </div>
        <CardDescription>Top trending skills in the industry right now.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="skill"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="demand" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
