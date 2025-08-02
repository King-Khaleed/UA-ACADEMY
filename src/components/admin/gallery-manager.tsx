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
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

const addGalleryImage = async (imageFile: File) => {
    console.log('Uploading image to gallery...');
    const storageRef = ref(storage, `gallery/${imageFile.name}-${Date.now()}`);
    await uploadBytes(storageRef, imageFile);
    console.log('Image uploaded. Getting download URL...');
    const url = await getDownloadURL(storageRef);
    console.log('Download URL received. Saving to Firestore...');

    await addDoc(collection(db, "galleryImages"), { 
        url, 
        alt: 'School gallery image',
        storagePath: storageRef.fullPath, // Store path for deletion
        createdAt: new Date(),
    });
    console.log('Image metadata saved to Firestore.');
};

const deleteGalleryImage = async (image: {id: string, storagePath: string}) => {
    console.log(`Deleting image ${image.id} from path ${image.storagePath}`);
    // Delete from Storage first
    const storageRef = ref(storage, image.storagePath);
    await deleteObject(storageRef);
    console.log('Image deleted from Storage. Deleting from Firestore...');
    
    // Then delete from Firestore
    await deleteDoc(doc(db, "galleryImages", image.id));
    console.log('Image metadata deleted from Firestore.');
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
            toast({
                variant: 'destructive',
                title: 'Upload Failed',
                description: 'Could not upload the image. Please check console for details.',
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
                    <CardDescription>Upload new photos or remove existing ones.</CardDescription>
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
                                                    This action cannot be undone. This will permanently delete the image from the gallery.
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
