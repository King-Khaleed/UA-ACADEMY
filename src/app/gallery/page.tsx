'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Lightbox } from '@/components/lightbox';
import { db } from '@/lib/firebase';
import { collection, getDocs, onSnapshot } from 'firebase/firestore';

const getGalleryImages = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "galleryImages"));
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching gallery images:", error);
        return [];
    }
};

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = onSnapshot(collection(db, "galleryImages"), 
      (snapshot) => {
        const fetchedImages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setImages(fetchedImages);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching gallery images:", error);
        setImages([]);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">School Gallery</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-primary-foreground/80">
            A glimpse into the vibrant life at UA Academy.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="relative aspect-[4/3] bg-muted animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : images.length === 0 ? (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold text-primary">Gallery Coming Soon!</h2>
                <p className="text-muted-foreground mt-2">Check back later to see photos from our school.</p>
            </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg shadow-lg group"
                onClick={() => setSelectedImage(image.src || image.url)}
              >
                <Image
                  src={image.src || image.url}
                  alt={image.alt || 'School gallery image'}
                  data-ai-hint={image.hint}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </div>
            ))}
          </div>
        )}
      </div>

      <Lightbox src={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}
