import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Target, Eye, Heart, CheckCircle } from 'lucide-react';

const leadership = [
  {
    name: 'Dr. Evelyn Reed',
    title: 'Principal',
    image: 'https://placehold.co/400x400.png',
    hint: 'woman portrait professional',
  },
  {
    name: 'Mr. David Chen',
    title: 'Head of Primary School',
    image: 'https://placehold.co/400x400.png',
    hint: 'man portrait professional',
  },
  {
    name: 'Ms. Anita Desai',
    title: 'Head of Secondary School',
    image: 'https://placehold.co/400x400.png',
    hint: 'woman portrait teacher',
  },
];

const coreValues = [
    { title: 'Excellence', icon: <CheckCircle className="h-6 w-6 text-accent" /> },
    { title: 'Integrity', icon: <Heart className="h-6 w-6 text-accent" /> },
    { title: 'Respect', icon: <UsersIcon className="h-6 w-6 text-accent" /> },
    { title: 'Community', icon: <BuildingIcon className="h-6 w-6 text-accent" /> },
];

export default function AboutPage() {
  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">About UA Academy</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-primary-foreground/80">
            Discover the heart of our school: our mission, our history, and the people who lead us.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <Card className="border-0 shadow-none">
            <CardHeader className="flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full"><Target className="h-8 w-8 text-primary" /></div>
              <CardTitle className="text-3xl text-primary">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground">
                To provide a stimulating and inclusive learning environment that empowers students to achieve their full potential, foster critical thinking, and become compassionate, responsible global citizens.
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-none">
            <CardHeader className="flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full"><Eye className="h-8 w-8 text-primary" /></div>
              <CardTitle className="text-3xl text-primary">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground">
                To be a leading educational institution recognized for its academic excellence, innovative teaching methods, and commitment to holistic development, shaping the leaders of tomorrow.
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* History Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our History</h2>
                <p className="text-muted-foreground mb-4">Founded in 1998 with a small cohort of 50 students, UA Academy was born from a vision to create a school that prioritized not just academic rigor, but also character and creativity. </p>
                <p className="text-muted-foreground">Over the decades, we have grown into a thriving community, expanding our campus and programs while remaining true to our founding principles. Today, we proudly serve over 1,200 students from diverse backgrounds, continuing our legacy of educational excellence.</p>
            </div>
             <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                src="https://placehold.co/600x400.png"
                alt="UA Academy campus building"
                data-ai-hint="school building modern"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                />
            </div>
        </div>


        {/* Core Values */}
        <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            These values are the pillars of our community, guiding every decision we make and every lesson we teach.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {coreValues.map(value => (
                <div key={value.title} className="flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-3">{value.icon}</div>
                    <h3 className="text-xl font-semibold text-primary">{value.title}</h3>
                </div>
            ))}
            </div>
        </div>


        {/* Leadership Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Meet Our Leadership
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Guiding our school with experience and passion.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {leadership.map((leader) => (
              <Card key={leader.name} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                 <CardContent className="p-0">
                  <Avatar className="w-full h-64 rounded-t-lg rounded-b-none">
                    <AvatarImage src={leader.image} data-ai-hint={leader.hint} className="object-cover" />
                    <AvatarFallback>{leader.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary">{leader.name}</h3>
                    <p className="text-accent font-semibold">{leader.title}</p>
                  </div>
                 </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// Additional SVG Icons
function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }
  
  function BuildingIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M12 6h.01" />
        <path d="M12 10h.01" />
        <path d="M12 14h.01" />
        <path d="M16 10h.01" />
        <path d="M16 14h.01" />
        <path d="M8 10h.01" />
        <path d="M8 14h.01" />
      </svg>
    )
  }
