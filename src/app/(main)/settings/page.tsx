import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6">
          {/* Profile Management */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Management</CardTitle>
              <CardDescription>Edit your personal info, academic background, and skills.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Your full name" defaultValue="Alex Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Your email" defaultValue="alex.doe@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="resume">Resume</Label>
                <Input id="resume" type="file" />
              </div>
            </CardContent>
            <CardContent>
              <Button>Save Profile</Button>
            </CardContent>
          </Card>

          <Separator />

          {/* Career Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Career Preferences</CardTitle>
              <CardDescription>Choose your dream job roles, industries, and companies.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="job-roles">Dream Job Roles</Label>
                <Input id="job-roles" placeholder="e.g., AI Engineer, Product Manager" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industries">Target Industries</Label>
                <Input id="industries" placeholder="e.g., Tech, Finance, Healthcare" />
              </div>
            </CardContent>
            <CardContent>
              <Button>Save Preferences</Button>
            </CardContent>
          </Card>

          <Separator />

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Toggle email, SMS, and app notifications.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="email-notifications">Email Notifications</Label>
                <Switch id="email-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="sms-notifications">SMS Notifications</Label>
                <Switch id="sms-notifications" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="app-notifications">In-App Notifications</Label>
                <Switch id="app-notifications" defaultChecked />
              </div>
            </CardContent>
          </Card>

           <Separator />

           {/* Privacy & Security */}
           <Card>
            <CardHeader>
              <CardTitle>Privacy & Security</CardTitle>
              <CardDescription>Manage who can view your profile and your security settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                <Label>Who can view your profile and projects?</Label>
                 <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Select privacy setting" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Everyone</SelectItem>
                    <SelectItem value="connections">Connections Only</SelectItem>
                    <SelectItem value="private">Only Me</SelectItem>
                  </SelectContent>
                </Select>
              </div>
               <div className="flex items-center justify-between mt-4">
                <Label htmlFor="2fa">Two-Factor Authentication (2FA)</Label>
                <Switch id="2fa" />
              </div>
              <Button variant="outline" className="mt-4">Change Password</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
