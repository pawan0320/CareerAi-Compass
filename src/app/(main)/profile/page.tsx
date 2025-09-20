import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { GraduationCap, Briefcase, Target, User } from 'lucide-react';

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
  const skills = ["Python", "JavaScript", "React", "Node.js", "GenAI", "SQL"];

  return (
    <>
      <Header title="My Profile" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={userAvatar?.imageUrl} alt="User avatar" data-ai-hint={userAvatar?.imageHint} />
                      <AvatarFallback>
                        <User className="h-10 w-10" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-2xl">Alex Doe</CardTitle>
                        <CardDescription>B.Tech, Computer Science | Graduating 2025</CardDescription>
                        <p className="text-sm text-muted-foreground mt-1">alex.doe@example.com | +1 234 567 890</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
              <Button>Edit Profile</Button>
            </CardContent>
          </Card>

          <Separator />

          {/* Academic & Skills Section */}
          <Card>
            <CardHeader>
                <div className='flex items-center gap-2'>
                    <GraduationCap className="w-6 h-6 text-primary" />
                    <CardTitle>Academic & Skills</CardTitle>
                </div>
              <CardDescription>Your academic performance and technical abilities.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <h4 className="font-semibold">Skills</h4>
                <div className="flex flex-wrap gap-2">
                    {skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                </div>
                <Separator className='my-4' />
                <h4 className="font-semibold">Completed Courses</h4>
                <ul className='list-disc list-inside text-sm text-muted-foreground'>
                    <li>Data Structures & Algorithms</li>
                    <li>Database Management Systems</li>
                    <li>Operating Systems</li>
                    <li>Machine Learning Foundations</li>
                </ul>
            </CardContent>
          </Card>

          <Separator />
          
          {/* Career Goals */}
          <Card>
            <CardHeader>
                <div className='flex items-center gap-2'>
                    <Target className="w-6 h-6 text-primary" />
                    <CardTitle>Career Goals</CardTitle>
                </div>
              <CardDescription>Your aspirations for your future career.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                        <h4 className="font-semibold mb-2">Dream Job Role</h4>
                        <p className="text-muted-foreground">Data Engineer</p>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Dream Companies</h4>
                        <p className="text-muted-foreground">Google, Amazon, Netflix</p>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Preferred Industries</h4>
                        <p className="text-muted-foreground">Technology, Finance</p>
                    </div>
                </div>
                 <CardFooter className="p-0 pt-6">
                    <Button variant="outline">Edit Goals</Button>
                </CardFooter>
            </CardContent>
          </Card>

        </div>
      </main>
    </>
  );
}
