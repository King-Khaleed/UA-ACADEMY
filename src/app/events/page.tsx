import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays } from 'lucide-react';

const events = [
  {
    date: 'Oct 25, 2024',
    title: 'Annual Sports Day',
    description: 'A day of fun, competition, and teamwork on the sports field. All students from primary and secondary sections are encouraged to participate.',
  },
  {
    date: 'Nov 12, 2024',
    title: 'Science & Arts Exhibition',
    description: 'Showcasing the incredible projects and talents of our students. Parents are welcome to visit the exhibition from 10 AM to 4 PM.',
  },
  {
    date: 'Dec 15, 2024',
    title: 'End of Year Concert',
    description: 'A festive celebration with music, drama, and dance performances by our talented students. A perfect way to usher in the holiday season.',
  },
  {
    date: 'Jan 20, 2025',
    title: 'Parent-Teacher Conference',
    description: 'An important opportunity for parents to discuss their child\'s progress with teachers. Appointments can be booked via the school portal.',
  },
  {
    date: 'Feb 14, 2025',
    title: 'Charity Bake Sale',
    description: 'Our annual bake sale to raise funds for a local children\'s charity. Come and enjoy delicious treats for a good cause.',
  },
  {
    date: 'Mar 08, 2025',
    title: 'International Day',
    description: 'A celebration of the diverse cultures within our school community, featuring food, costumes, and presentations from around the world.',
  },
];

export default function EventsPage() {
  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">School Events</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-primary-foreground/80">
            Stay up-to-date with our vibrant calendar of events, workshops, and celebrations.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col bg-background shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-4 text-primary">
                  <CalendarDays className="h-6 w-6" />
                  <p className="font-semibold text-lg">{event.date}</p>
                </div>
                <CardTitle className="pt-4 text-2xl">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
