'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, CheckCircle, Loader2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { supabase, IMAGE_BUCKET_NAME } from '@/lib/supabase';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const defaultContent = {
    heroTitle: 'UA Academy',
    heroSubtitle: 'Inspiring Excellence from Nursery to Graduation',
    heroImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920',
};

// This function now uploads the hero image to Supabase Storage.
const updateHeroContent = async (data: any, imageFile: File | null) => {
    let imageUrl = data.heroImage;

    if (imageFile) {
        console.log('Uploading hero image to Supabase...');
        const fileName = `hero/${imageFile.name}-${Date.now()}`;
        
        // Step 1: Upload the file to Supabase Storage
        const { error: uploadError } = await supabase.storage
            .from(IMAGE_BUCKET_NAME)
            .upload(fileName, imageFile, {
                cacheControl: '3600',
                upsert: true, // Overwrite if a file with the same name exists
            });

        if (uploadError) {
            console.error('Supabase hero image upload error:', uploadError);
            throw uploadError;
        }

        // Step 2: Get the public URL for the uploaded file
        const { data: urlData } = supabase.storage
            .from(IMAGE_BUCKET_NAME)
            .getPublicUrl(fileName);
        
        if (!urlData?.publicUrl) {
            throw new Error('Could not get public URL from Supabase for hero image.');
        }
        imageUrl = urlData.publicUrl;
        console.log('Hero image public URL received from Supabase:', imageUrl);
    }

    // Step 3: Save the content (with the new URL) to Firestore
    const docRef = doc(db, "content", "homepage");
    const contentToSave = {
        heroTitle: data.heroTitle,
        heroSubtitle: data.heroSubtitle,
        heroImage: imageUrl
    };

    console.log('Saving hero content to Firestore...', contentToSave);
    await setDoc(docRef, contentToSave, { merge: true });
    console.log('Hero content saved to Firestore.');

    return imageUrl;
};


export function HeroEditor() {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [newImage, setNewImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "content", "homepage"), (doc) => {
        const content = doc.exists() ? doc.data() : defaultContent;
        setTitle(content.heroTitle);
        setSubtitle(content.heroSubtitle);
        setImageUrl(content.heroImage);
        setPreviewUrl(content.heroImage);
        setIsLoading(false);
    }, (error) => {
        console.error("Error fetching hero content:", error);
        toast({
          variant: 'destructive',
          title: 'Failed to load content',
          description: 'Could not fetch hero section data.',
        });
        // Use default content on error
        setTitle(defaultContent.heroTitle);
        setSubtitle(defaultContent.heroSubtitle);
        setImageUrl(defaultContent.heroImage);
        setPreviewUrl(defaultContent.heroImage);
        setIsLoading(false);
    });

    return () => unsub();
  }, [toast]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
       // Check file size before setting the new image
      if (file.size > MAX_FILE_SIZE) {
        toast({
            variant: 'destructive',
            title: 'File Too Large',
            description: `The selected file exceeds the 5MB size limit.`,
        });
        e.target.value = "";
        return;
      }
      setNewImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const newImageUrl = await updateHeroContent({ heroTitle: title, heroSubtitle: subtitle, heroImage: imageUrl }, newImage);

      toast({
        title: 'Success!',
        description: 'Hero section has been updated successfully.',
        action: <CheckCircle className="h-5 w-5 text-green-500" />,
      });

      // If a new image was uploaded, update state to reflect the new permanent URL
      if (newImage) {
        setImageUrl(newImageUrl);
        setPreviewUrl(newImageUrl);
        setNewImage(null); // Clear the new image file
      }
    } catch (error) {
      console.error("Failed to save hero content:", error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: `An error occurred while saving: ${errorMessage}`,
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
     return (
        <Card>
            <CardHeader>
                <CardTitle>Edit Hero Section</CardTitle>
                <CardDescription>Update the main title, subtitle, and background image for the homepage.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Hero Title</Label>
                        <div className="h-10 w-full bg-muted rounded-md animate-pulse" />
                    </div>
                     <div className="space-y-2">
                        <Label>Hero Subtitle</Label>
                        <div className="h-10 w-full bg-muted rounded-md animate-pulse" />
                    </div>
                     <div className="space-y-2">
                        <Label>Background Image</Label>
                        <div className="aspect-video w-full max-w-md rounded-md bg-muted animate-pulse" />
                    </div>
                </div>
            </CardContent>
        </Card>
     )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Hero Section</CardTitle>
        <CardDescription>Update the main title, subtitle, and background image for the homepage (max 5MB).</CardDescription>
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
                <Image src={previewUrl} alt="Hero background preview" fill sizes="50vw" className="object-cover" />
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
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
