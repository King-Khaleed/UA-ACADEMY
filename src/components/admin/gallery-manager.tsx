'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Mock data and functions
const initialImages = [
    { id: '1', url: 'https://images.unsplash.com/photo-1543144218-1ea3295e8def?q=80&w=600' },
    { id: '2', url: 'https://images.unsplash.com/photo-1596727362302-b88321c73887?q=80&w=400' },
    { id: '3', url: 'https://images.unsplash.com/photo-1517251945388-85474a2b35a7?q=80&w=600' },
    { id: '4', url: 'https://images.unsplash.com/photo-1628126932483-348ff7413f56?q=80&w=600' },
];

const getGalleryImages = async () => {
    // In a real app, fetch from Firestore collection 'galleryImages'
    return new Promise(resolve => setTimeout(() => resolve(initialImages), 500));
};

const addGalleryImage = async (imageFile: File) => {
    // In a real app: 1. Upload to Storage. 2. Get URL. 3. Add URL to Firestore.
    const newId = (Math.random() * 1000).toString();
    const newImageUrl = URL.createObjectURL(imageFile);
    console.log(`Uploading ${imageFile.name}...`);
    return new Promise(resolve => setTimeout(() => resolve({ id: newId, url: newImageUrl }), 1000));
};

const deleteGalleryImage = async (imageId: string) => {
    // In a real app: 1. Delete from Firestore. 2. Delete from Storage.
    console.log(`Deleting image ${imageId}...`);
    return new Promise(resolve => setTimeout(resolve, 500));
};


export function GalleryManager() {
    const [images, setImages] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const loadImages = async () => {
            setIsLoading(true);
            const fetchedImages = await getGalleryImages() as any[];
            setImages(fetchedImages);
            setIsLoading(false);
        };
        loadImages();
    }, []);

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            const newImage = await addGalleryImage(file) as any;
            setImages(prev => [...prev, newImage]);
            toast({
                title: 'Image Uploaded',
                description: 'The new image has been added to the gallery.',
                action: <CheckCircle className="h-5 w-5 text-green-500" />,
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Upload Failed',
                description: 'Could not upload the image. Please try again.',
            });
        } finally {
            setIsUploading(false);
            // Reset file input
            if(fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleDelete = async (imageId: string) => {
        try {
            await deleteGalleryImage(imageId);
            setImages(prev => prev.filter(img => img.id !== imageId));
            toast({
                title: 'Image Deleted',
                description: 'The image has been removed from the gallery.',
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Deletion Failed',
                description: 'Could not delete the image. Please try again.',
            });
        }
    };


    return (
        <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Manage Gallery</CardTitle>
                    <CardDescription>Upload new photos or remove existing ones.</CardDescription>
                </div>
                <Button onClick={handleFileSelect} disabled={isUploading}>
                    <Upload className="mr-2 h-4 w-4" />
                    {isUploading ? 'Uploading...' : 'Upload Image'}
                </Button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleUpload}
                    className="hidden"
                    accept="image/*"
                />
            </CardHeader>
            <CardContent>
                {isLoading ? (
                     <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {Array.from({length: 4}).map((_, i) => (
                           <div key={i} className="aspect-square bg-muted animate-pulse rounded-md" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {images.map(image => (
                            <div key={image.id} className="relative group aspect-square">
                                <Image
                                    src={image.url}
                                    alt="Gallery image"
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded-md"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                     <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                             <Button variant="destructive" size="icon">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the image from your gallery.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(image.id)}>
                                                    Yes, delete it
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                 { !isLoading && images.length === 0 && (
                    <div className="text-center py-10 border-2 border-dashed rounded-md">
                        <p className="text-muted-foreground">No images in the gallery yet.</p>
                        <p className="text-sm text-muted-foreground">Click "Upload Image" to get started.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
