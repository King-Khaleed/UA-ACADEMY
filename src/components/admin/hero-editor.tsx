'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, CheckCircle } from 'lucide-react';

// Mock functions that would interact with Firebase
const getHeroContent = async () => {
  // In a real app, this would fetch from Firestore
  return {
    title: 'UA Academy',
    subtitle: 'Inspiring Excellence from Nursery to Graduation',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920',
  };
};

const updateHeroContent = async (data: any, imageFile: File | null) => {
  // In a real app, this would:
  // 1. Upload `imageFile` to Firebase Storage if it exists.
  // 2. Get the new image URL.
  // 3. Update the Firestore document with the new text and URL.
  console.log('Updating hero content:', data);
  if (imageFile) {
    console.log('Uploading new image:', imageFile.name);
  }
  return new Promise(resolve => setTimeout(resolve, 1000)); // Simulate async operation
};


export function HeroEditor() {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [newImage, setNewImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    async function loadContent() {
      setIsLoading(true);
      try {
        const content = await getHeroContent();
        setTitle(content.title);
        setSubtitle(content.subtitle);
        setImageUrl(content.imageUrl);
        setPreviewUrl(content.imageUrl);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Failed to load content',
          description: 'Could not fetch hero section data.',
        });
      } finally {
        setIsLoading(false);
      }
    }
    loadContent();
  }, [toast]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateHeroContent({ title, subtitle }, newImage);
      toast({
        title: 'Success!',
        description: 'Hero section has been updated successfully.',
        action: <CheckCircle className="h-5 w-5 text-green-500" />,
      });
      if (newImage) {
        setImageUrl(previewUrl);
        setNewImage(null);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: 'An error occurred while saving. Please try again.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div>Loading editor...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Hero Section</CardTitle>
        <CardDescription>Update the main title, subtitle, and background image for the homepage.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="hero-title">Hero Title</Label>
            <Input
              id="hero-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., UA Academy"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hero-subtitle">Hero Subtitle</Label>
            <Input
              id="hero-subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g., Inspiring the next generation"
            />
          </div>
          <div className="space-y-2">
            <Label>Background Image</Label>
            {previewUrl && (
              <div className="mt-2 relative aspect-video w-full max-w-md rounded-md overflow-hidden border">
                <Image src={previewUrl} alt="Hero background preview" layout="fill" objectFit="cover" />
              </div>
            )}
            <div className="mt-2">
                <Button type="button" variant="outline" asChild>
                    <label htmlFor="hero-image-upload" className="cursor-pointer">
                        <Upload className="mr-2 h-4 w-4" />
                        {newImage ? 'Change Image' : 'Upload New Image'}
                    </label>
                </Button>
                <input
                    id="hero-image-upload"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleImageChange}
                />
            </div>
             {newImage && <p className="text-sm text-muted-foreground mt-1">New: {newImage.name}</p>}
          </div>

          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
