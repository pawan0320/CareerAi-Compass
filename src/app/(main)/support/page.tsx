import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SupportPage() {
  return (
    <>
      <Header title="Support" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Support</CardTitle>
            <CardDescription>Get help and support.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Support content coming soon...</p>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
