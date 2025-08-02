'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, Trash2, CheckCircle, Loader2 } from 'lucide-react';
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
import { supabase, IMAGE_BUCKET_NAME } from '@/lib/supabase';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const addGalleryImage = async (imageFile: File) => {
    const fileName = `gallery/${imageFile.name}-${Date.now()}`;
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;
    if (!token) throw new Error('Not authenticated');

    const { error: uploadError } = await supabase.storage
        .from(IMAGE_BUCKET_NAME)
        .upload(fileName, imageFile);

    if (uploadError) {
        throw uploadError;
    }

    const { data: urlData } = supabase.storage
        .from(IMAGE_BUCKET_NAME)
        .getPublicUrl(fileName);

    if (!urlData?.publicUrl) {
        throw new Error('Could not get public URL from Supabase.');
    }
    const publicUrl = urlData.publicUrl;

    const { error: dbError } = await supabase
        .from('galleryImages')
        .insert({
            url: publicUrl,
            alt: 'School gallery image',
            storagePath: fileName,
        });

    if (dbError) {
        throw dbError;
    }
};

const deleteGalleryImage = async (image: {id: string, storagePath: string}) => {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;
    if (!token) throw new Error('Not authenticated');

    const { error: deleteError } = await supabase.storage
        .from(IMAGE_BUCKET_NAME)
        .remove([image.storagePath]);

    if (deleteError) {
        console.warn('Supabase deletion warning (might be okay if file already gone):', deleteError.message);
    }

    const { error: dbError } = await supabase
        .from('galleryImages')
        .delete()
        .match({ id: image.id });
    
    if (dbError) {
        throw dbError;
    }
};


export function GalleryManager() {
    const [images, setImages] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchImages = async () => {
            const { data, error } = await supabase
                .from('galleryImages')
                .select('*')
                .order('createdAt', { ascending: false });

            if (error) {
                console.error("Error fetching gallery images in real-time:", error);
                toast({ variant: 'destructive', title: 'Error', description: 'Could not load gallery images.' });
            } else {
                setImages(data || []);
            }
             setIsLoading(false);
        };

        fetchImages();

        const channel = supabase.channel('realtime-gallery')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'galleryImages' }, () => {
                fetchImages();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [toast]);

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (file.size > MAX_FILE_SIZE) {
            toast({
                variant: 'destructive',
                title: 'File Too Large',
                description: `The selected file exceeds the 5MB size limit.`,
            });
            if(fileInputRef.current) fileInputRef.current.value = "";
            return;
        }

        setIsUploading(true);
        try {
            await addGalleryImage(file);
            toast({
                title: 'Image Uploaded',
                description: 'The new image has been added to the gallery.',
                action: <CheckCircle className="h-5 w-5 text-green-500" />,
            });
        } catch (error) {
            console.error("Gallery upload failed:", error);
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            toast({
                variant: 'destructive',
                title: 'Upload Failed',
                description: `Could not upload the image: ${errorMessage}`,
            });
        } finally {
            setIsUploading(false);
            if(fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleDelete = async (image: {id: string, storagePath: string}) => {
        try {
            await deleteGalleryImage(image);
            toast({
                title: 'Image Deleted',
                description: 'The image has been removed from the gallery.',
            });
        } catch (error) {
            console.error("Gallery deletion failed:", error);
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
                    <CardDescription>Upload new photos or remove existing ones (max 5MB).</CardDescription>
                </div>
                <Button onClick={handleFileSelect} disabled={isUploading}>
                    {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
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
                        {Array.from({length: 5}).map((_, i) => (
                           <div key={i} className="aspect-square bg-muted animate-pulse rounded-md" />
                        ))}
                    </div>
                ) : images.length === 0 ? (
                     <div className="text-center py-10 border-2 border-dashed rounded-md">
                        <p className="text-muted-foreground">No images in the gallery yet.</p>
                        <p className="text-sm text-muted-foreground">Click "Upload Image" to get started.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {images.map(image => (
                            <div key={image.id} className="relative group aspect-square">
                                <Image
                                    src={image.url}
                                    alt={image.alt || 'Gallery image'}
                                    fill
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                                    className="object-cover rounded-md"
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
                                                    This action cannot be undone. This will permanently delete the image.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(image)}>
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
            </CardContent>
        </Card>
    )
}
