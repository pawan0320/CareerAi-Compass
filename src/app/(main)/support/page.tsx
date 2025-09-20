import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const faqItems = [
  {
    question: "How do I upload my resume?",
    answer: "You can upload your resume on the 'Career Tools' page. We currently support .txt files and will be adding support for PDF and DOCX soon.",
  },
  {
    question: "What is a Job Fit Score?",
    answer: "The Job Fit Score is an AI-powered analysis that compares your resume against a job description to give you a percentage match. It helps you identify which key skills you are missing.",
  },
  {
    question: "How can I schedule mock tests?",
    answer: "The mock test scheduler is coming soon! It will be available under the 'Career Tools' section and will allow you to book practice interviews and aptitude tests.",
  },
  {
    question: "Where do I see certification recommendations?",
    answer: "On the 'Career Tools' page, you can use the Recommendations tool. Upload your resume and enter your career goals, and our AI will suggest relevant certifications and internships.",
  },
];

export default function SupportPage() {
  return (
    <>
      <Header title="Support" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6">
          {/* FAQ Section */}
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Find answers to common questions about CareerAI Compass.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
              <CardDescription>Still have questions? Reach out to our support team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="e.g., Resume parsing error" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Describe your issue in detail..." rows={5} />
              </div>
              <Button>Submit Ticket</Button>
            </CardContent>
          </Card>

          {/* About Section */}
          <Card>
            <CardHeader>
              <CardTitle>About CareerAI Compass</CardTitle>
              <CardDescription>Our vision and mission.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                <strong>Vision & Mission:</strong> CareerCompass AI empowers students with AI-driven career guidance, resume verification, and placement readiness.
              </p>
              <p>
                <strong>How It Works:</strong> Simply upload your resume, and our AI will provide a job fit score, recommend certifications and internships, and prepare you for placements with mock tests.
              </p>
              <p>
                <strong>Unique Selling Point (USP):</strong> We provide verified resumes, real-time career updates, and adaptive placement guidance that is tailored to you, not generic like other platforms.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
