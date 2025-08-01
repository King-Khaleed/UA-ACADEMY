import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Baby,
  GraduationCap,
  BookMarked,
  Palette,
  Atom,
  Languages,
  Calculator,
  Globe,
  Music,
} from 'lucide-react';

const nurserySubjects = [
  { name: 'Language & Literacy', icon: <Languages /> },
  { name: 'Numeracy Skills', icon: <Calculator /> },
  { name: 'Creative Arts', icon: <Palette /> },
  { name: 'World Exploration', icon: <Globe /> },
  { name: 'Music & Movement', icon: <Music /> },
];

const primarySubjects = [
  { name: 'English Language', icon: <Languages /> },
  { name: 'Mathematics', icon: <Calculator /> },
  { name: 'Basic Science', icon: <Atom /> },
  { name: 'Social Studies', icon: <Globe /> },
  { name: 'Fine Arts & Music', icon: <Palette /> },
];

const secondarySubjects = [
  { name: 'Advanced Mathematics', icon: <Calculator /> },
  { name: 'Physics, Chemistry, Biology', icon: <Atom /> },
  { name: 'Literature & Languages', icon: <Languages /> },
  { name: 'Geography & History', icon: <Globe /> },
  { name: 'Information Technology', icon: <BookMarked /> },
];

export default function AcademicsPage() {
  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Our Curriculum</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-primary-foreground/80">
            A comprehensive educational framework designed to foster intellectual curiosity and a love for learning.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <Tabs defaultValue="nursery" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="nursery" className="py-3 px-2 text-base">
              <Baby className="w-5 h-5 mr-2 hidden sm:inline-block" /> Nursery
            </TabsTrigger>
            <TabsTrigger value="primary" className="py-3 px-2 text-base">
              <GraduationCap className="w-5 h-5 mr-2 hidden sm:inline-block" /> Primary
            </TabsTrigger>
            <TabsTrigger value="secondary" className="py-3 px-2 text-base">
              <BookMarked className="w-5 h-5 mr-2 hidden sm:inline-block" /> Secondary
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="nursery" className="mt-8">
            <AcademicSection
              title="Nursery School Curriculum"
              approach="Our play-based learning approach for nursery students fosters creativity, social skills, and a love for discovery in a nurturing environment. We focus on hands-on activities that make learning fun and engaging."
              subjects={nurserySubjects}
            />
          </TabsContent>
          <TabsContent value="primary" className="mt-8">
            <AcademicSection
              title="Primary School Curriculum"
              approach="In primary school, we build a strong foundation in core academic subjects while encouraging critical thinking and problem-solving. Our curriculum is designed to be challenging yet supportive, promoting both individual growth and collaborative skills."
              subjects={primarySubjects}
            />
          </TabsContent>
          <TabsContent value="secondary" className="mt-8">
            <AcademicSection
              title="Secondary School Curriculum"
              approach="Our secondary curriculum prepares students for higher education and future careers. We offer a rigorous academic program with a wide range of subjects, encouraging students to pursue their passions and develop specialized knowledge."
              subjects={secondarySubjects}
            />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

function AcademicSection({ title, approach, subjects }: { title: string, approach: string, subjects: { name: string, icon: React.ReactNode }[] }) {
  return (
    <Card className="border-2 border-primary/10 shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl text-primary">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-primary mb-2">Teaching Approach</h3>
          <p className="text-muted-foreground">{approach}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-primary mb-4">Key Subjects</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map(subject => (
              <div key={subject.name} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <div className="text-primary">{subject.icon}</div>
                <span className="font-medium">{subject.name}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
