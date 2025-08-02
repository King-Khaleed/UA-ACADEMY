'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Baby,
  BookMarked,
  CalendarDays,
  GraduationCap,
  MoveRight,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

const defaultHeroContent = {
    heroTitle: 'UA Academy',
    heroSubtitle: 'Inspiring Excellence from Nursery to Graduation',
    heroImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920',
};


export default function Home() {
  const [heroContent, setHeroContent] = useState(defaultHeroContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      if (!supabase) {
        setLoading(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('content')
        .select('*')
        .eq('page', 'homepage')
        .single();
      
      if (error && error.code !== 'PGRST116') {
        // PGRST116 means no rows were found, which is not a critical error.
        console.error("Error fetching homepage content:", error);
      }
      
      if (data) {
        setHeroContent({
          heroTitle: data.heroTitle,
          heroSubtitle: data.heroSubtitle,
          heroImage: data.heroImage,
        });
      } else {
        setHeroContent(defaultHeroContent);
      }
      
      setLoading(false);
    }
    fetchContent();

    if (!supabase) return;

    const channel = supabase.channel('realtime-content')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'content', filter: 'page=eq.homepage' }, (payload) => {
        const newContent = payload.new as any;
        setHeroContent({
          heroTitle: newContent.heroTitle,
          heroSubtitle: newContent.heroSubtitle,
          heroImage: newContent.heroImage,
        });
      })
      .subscribe();
      
    return () => {
        supabase.removeChannel(channel);
    };
  }, []);

  const schoolArms = [
    {
      name: 'Nursery School',
      description: 'Nurturing curiosity and creativity in a playful, safe environment.',
      icon: <Baby className="h-10 w-10 text-primary" />,
      href: '/academics#nursery',
    },
    {
      name: 'Primary School',
      description: 'Building strong foundations in core subjects and character development.',
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      href: '/academics#primary',
    },
    {
      name: 'Secondary School',
      description: 'Preparing students for a higher education and future leadership roles.',
      icon: <BookMarked className="h-10 w-10 text-primary" />,
      href: '/academics#secondary',
    },
  ];

  const events = [
    {
      date: 'Oct 25, 2024',
      title: 'Annual Sports Day',
      description: 'A day of fun, competition, and teamwork on the sports field.',
    },
    {
      date: 'Nov 12, 2024',
      title: 'Science & Arts Exhibition',
      description: 'Showcasing the incredible projects and talents of our students.',
    },
    {
      date: 'Dec 15, 2024',
      title: 'End of Year Concert',
      description: 'A festive celebration with music, drama, and dance performances.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah L.',
      role: 'Parent',
      quote:
        'UA Academy has been a second home for my children. The teachers are dedicated, and the community is so welcoming. We couldn\'t be happier.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100',
      hint: 'woman portrait',
    },
    {
      name: 'David C.',
      role: 'Parent',
      quote:
        'The focus on both academic excellence and personal growth is what sets this school apart. My son has thrived here since day one.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100',
      hint: 'man portrait',
    },
    {
      name: 'Emily R.',
      role: 'Alumni',
      quote:
        'The foundation I received at UA Academy prepared me for the challenges of university and beyond. I am forever grateful for my time here.',
      avatar: 'https://images.unsplash.com/photo-1594744800832-c7424a0ae420?q=80&w=100',
      hint: 'student portrait',
    },
  ];

  if (loading) {
    return (
        <div className="flex flex-col">
            <div className="relative h-[80vh] w-full bg-muted animate-pulse" />
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="h-10 w-1/2 mx-auto bg-muted animate-pulse rounded-md" />
                <div className="h-6 w-3/4 mx-auto bg-muted animate-pulse rounded-md mt-4" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="h-48 bg-muted animate-pulse rounded-lg" />
                    <div className="h-48 bg-muted animate-pulse rounded-lg" />
                    <div className="h-48 bg-muted animate-pulse rounded-lg" />
                </div>
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-white">
        <Image
          src={heroContent.heroImage}
          alt="UA Academy building"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight drop-shadow-lg">
            {heroContent.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200 drop-shadow-md">
            {heroContent.heroSubtitle}
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">
              Enroll Now <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* School Arms Section */}
      <section id="our-programs" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              A Foundation for Life
            </h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
              We provide a comprehensive and enriching educational journey for students at every stage of their development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {schoolArms.map((arm) => (
              <Card key={arm.name} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full">
                    {arm.icon}
                  </div>
                  <CardTitle className="mt-4 text-2xl text-primary">{arm.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{arm.description}</p>

                  <Button variant="link" asChild className="mt-4 text-primary">
                    <Link href={arm.href}>Explore Curriculum <MoveRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Upcoming Events
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Join our vibrant school community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card key={event.title} className="flex flex-col bg-background">
                <CardHeader>
                  <div className="flex items-center gap-4 text-primary">
                    <CalendarDays className="h-6 w-6" />
                    <p className="font-semibold">{event.date}</p>
                  </div>
                  <CardTitle className="pt-2">{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              What Our Community Says
            </h2>
          </div>
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <Avatar className="w-20 h-20 mb-4 border-4 border-accent">
                          <AvatarImage src={testimonial.avatar} data-ai-hint={testimonial.hint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <p className="text-muted-foreground italic mb-4">
                          "{testimonial.quote}"
                        </p>
                        <p className="font-bold text-primary">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold">Ready to Join the UA Family?</h2>
          <p className="mt-2 text-lg max-w-2xl mx-auto text-primary-foreground/80">
            Discover a place where your child can grow, learn, and excel. Get in touch to start the journey.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
