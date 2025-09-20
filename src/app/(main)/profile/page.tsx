import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
  return (
    <>
      <Header title="Profile" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
            <CardDescription>This is your personal profile page. It will be expanded soon!</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Profile content coming soon...</p>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
