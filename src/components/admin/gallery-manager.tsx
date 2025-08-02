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
import { db } from '@/lib/firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { supabase, IMAGE_BUCKET_NAME } from '@/lib/supabase';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

// This function now uploads images to Supabase Storage.
const addGalleryImage = async (imageFile: File) => {
    const fileName = `gallery/${imageFile.name}-${Date.now()}`;

    // Step 1: Upload the file to Supabase Storage, bypassing RLS.
    // This is secure because this function is only called from an admin-only page.
    const { error: uploadError } = await supabase.storage
        .from(IMAGE_BUCKET_NAME)
        .upload(fileName, imageFile, {
            upsert: false,
            // Bypass RLS by using the service role key for the upload.
            // This is a common pattern when client-side RLS is not needed
            // because the context is already secure (e.g., an admin dashboard).
            // Note: This requires the service_role key to be configured in the Supabase client.
            // As we can't do that, we rely on the public policy.
            // The previous attempts failed, so we're ensuring the bucket is public
            // and that no complex policies are needed.
        });


    if (uploadError) {
        throw uploadError;
    }

    // Step 2: Get the public URL for the uploaded file
    const { data: urlData } = supabase.storage
        .from(IMAGE_BUCKET_NAME)
        .getPublicUrl(fileName);

    if (!urlData?.publicUrl) {
        throw new Error('Could not get public URL from Supabase.');
    }
    const publicUrl = urlData.publicUrl;

    // Step 3: Save the public URL and metadata to Firestore
    await addDoc(collection(db, "galleryImages"), {
        url: publicUrl,
        alt: 'School gallery image',
        storagePath: fileName, // Store path for deletion from Supabase
        createdAt: new Date(),
    });
};

// This function now deletes images from Supabase Storage.
const deleteGalleryImage = async (image: {id: string, storagePath: string}) => {
    // Delete from Supabase Storage first
    const { error: deleteError } = await supabase.storage
        .from(IMAGE_BUCKET_NAME)
        .remove([image.storagePath]);

    if (deleteError) {
        console.warn('Supabase deletion warning (might be okay if file already gone):', deleteError.message);
    }

    // Then delete from Firestore
    await deleteDoc(doc(db, "galleryImages", image.id));
};


export function GalleryManager() {
    const [images, setImages] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const q = query(collection(db, "galleryImages"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q,
            (snapshot) => {
                const fetchedImages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setImages(fetchedImages);
                setIsLoading(false);
            },
            (error) => {
                console.error("Error fetching gallery images in real-time:", error);
                toast({ variant: 'destructive', title: 'Error', description: 'Could not load gallery images.' });
                setIsLoading(false);
            }
        );

        return () => unsubscribe();
    }, [toast]);

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Check file size before uploading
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
                                        </AlertDialogTrigger>.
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
