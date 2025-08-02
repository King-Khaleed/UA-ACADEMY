'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { processContactRequest, type ContactRequestOutput } from '@/ai/flows/contact-flow';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';


const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  subject: z.string().min(5, {
    message: 'Subject must be at least 5 characters.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export function ContactForm() {
  const { toast } = useToast();
  const [submissionResult, setSubmissionResult] = useState<ContactRequestOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
        const result = await processContactRequest(values);
        setSubmissionResult(result);

        if (!result.isValidInquiry) {
             toast({
                variant: 'destructive',
                title: 'Invalid Inquiry',
                description: 'Our AI has determined this may not be a valid inquiry. Please revise your message.',
            });
        } else {
             toast({
                title: 'Message Sent!',
                description: 'Thank you for contacting us. We will get back to you shortly.',
            });
            form.reset();
        }

    } catch (error) {
        console.error("Failed to process contact form:", error);
        toast({
            variant: 'destructive',
            title: 'An Error Occurred',
            description: 'Could not send your message. Please try again later.',
        });
    }
  }

  return (
    <Card className="w-full shadow-lg">
        <CardHeader>
            <CardTitle className="text-2xl text-primary">Send us a Message</CardTitle>
            <CardDescription>We'd love to hear from you. Fill out the form and we'll be in touch.</CardDescription>
        </CardHeader>
        <CardContent>
             {submissionResult && submissionResult.isValidInquiry ? (
                <div className="space-y-4 text-center">
                    <Alert variant="default" className="border-green-500">
                        <AlertTitle className="text-green-700">Message Received!</AlertTitle>
                        <AlertDescription>
                           <p>Thank you for your inquiry about: **{submissionResult.category}**.</p>
                           <p className="mt-2">We've received your message and will get back to you soon.</p>
                        </AlertDescription>
                    </Alert>
                    <Button onClick={() => setSubmissionResult(null)}>Send Another Message</Button>
                </div>
            ) : (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                            <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                            <Input placeholder="you@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Subject</FormLabel>
                            <FormControl>
                            <Input placeholder="Admissions Inquiry" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                            <Textarea
                                placeholder="Tell us more about your inquiry..."
                                className="min-h-[120px]"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {form.formState.isSubmitting ? 'Processing...' : 'Send Message'}
                    </Button>
                    </form>
                </Form>
            )}
        </CardContent>
    </Card>
  );
}
