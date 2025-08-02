'use client';

import { AuthWrapper } from '@/components/auth-wrapper';
import { HeroEditor } from '@/components/admin/hero-editor';
import { GalleryManager } from '@/components/admin/gallery-manager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, ImageIcon } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <AuthWrapper>
      <div className="container mx-auto py-10">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">Admin Dashboard</CardTitle>
            <CardDescription>
              Manage your website's content from one place. Changes will be reflected on the live site.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="hero">
              <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 h-auto mb-6">
                 <TabsTrigger value="hero" className="py-2.5">
                   <Palette className="w-5 h-5 mr-2" />
                   Hero Section
                 </TabsTrigger>
                 <TabsTrigger value="gallery" className="py-2.5">
                   <ImageIcon className="w-5 h-5 mr-2" />
                   Image Gallery
                 </Tabs-Trigger>
              </TabsList>

              <TabsContent value="hero">
                <HeroEditor />
              </TabsContent>
              <TabsContent value="gallery">
                <GalleryManager />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </AuthWrapper>
  );
}
