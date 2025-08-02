'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Lightbox } from '@/components/lightbox';

// Mock Firestore data fetching
const getGalleryImages = async () => {
  // In a real app, this would fetch from Firestore
  // e.g. const querySnapshot = await getDocs(collection(db, "galleryImages"));
  // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return [
      { id: '1', src: 'https://images.unsplash.com/photo-1543144218-1ea3295e8def?q=80&w=600', hint: 'classroom students learning', alt: 'A classroom filled with desks and chairs' },
      { id: '2', src: 'https://images.unsplash.com/photo-1596727362302-b88321c73887?q=80&w=400', hint: 'student science experiment', alt: 'Young girl in black shirt holding a stick' },
      { id: '3', src: 'https://images.unsplash.com/photo-1517251945388-85474a2b35a7?q=80&w=600', hint: 'school library books', alt: 'Interior of a spacious classroom' },
      { id: '4', src: 'https://images.unsplash.com/photo-1628126932483-348ff7413f56?q=80&w=600', hint: 'children playing sports', alt: 'Group of young children sitting at a table smiling' },
      { id: '5', src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600', hint: 'graduation ceremony happy', alt: 'Three girls in graduation gowns celebrating' },
      { id: '6', src: 'https://images.unsplash.com/photo-1616474246029-813a8935a867?q=80&w=400', hint: 'kindergarten kids group', alt: 'Group of nursery school children sitting on the floor' },
      { id: '7', src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600', hint: 'teacher helping student', alt: 'A teacher helping a student in a classroom' },
      { id: '8', src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600', hint: 'students in library', alt: 'Students studying in the library' },
      { id: '9', src: 'https://images.unsplash.com/photo-1541123356219-2849d585b623?q=80&w=600', hint: 'school sports team', alt: 'School basketball team in a huddle' },
      { id: '10', src: 'https://images.unsplash.com/photo-1613909984931-64cde9a61474?q=80&w=600', hint: 'art class painting', alt: 'Children in an art class painting' },
  ];
};

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      const fetchedImages = await getGalleryImages();
      setImages(fetchedImages);
      setLoading(false);
    };
    fetchImages();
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
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg shadow-lg group"
                onClick={() => setSelectedImage(image.src)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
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
