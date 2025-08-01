'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Lightbox } from '@/components/lightbox';

const images = [
  { src: 'https://images.unsplash.com/photo-1543144218-1ea3295e8def?q=80&w=600', hint: 'classroom students learning', alt: 'A classroom filled with desks and chairs' },
  { src: 'https://images.unsplash.com/photo-1596727362302-b88321c73887?q=80&w=400', hint: 'student science experiment', alt: 'Young girl in black shirt holding a stick' },
  { src: 'https://images.unsplash.com/photo-1517251945388-85474a2b35a7?q=80&w=600', hint: 'school library books', alt: 'Interior of a spacious classroom' },
  { src: 'https://images.unsplash.com/photo-1628126932483-348ff7413f56?q=80&w=600', hint: 'children playing sports', alt: 'Group of young children sitting at a table smiling' },
  { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600', hint: 'graduation ceremony happy', alt: 'Three girls in graduation gowns celebrating' },
  { src: 'https://images.unsplash.com/photo-1616474246029-813a8935a867?q=80&w=400', hint: 'kindergarten kids group', alt: 'Group of nursery school children sitting on the floor' },
  { src: 'https://images.unsplash.com/photo-1720560739097-7685785f3956?q=80&w=600', hint: 'teacher helping student', alt: 'A well-lit school hallway with yellow lockers' },
  { src: 'https://images.unsplash.com/photo-1543144218-1ea3295e8def?q=80&w=600', hint: 'classroom students learning', alt: 'A classroom filled with desks and chairs' },
  { src: 'https://images.unsplash.com/photo-1628126932483-348ff7413f56?q=80&w=600', hint: 'children playing sports', alt: 'Group of young children sitting at a table smiling' },
  { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600', hint: 'graduation ceremony happy', alt: 'Three girls in graduation gowns celebrating' },
];


export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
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
      </div>

      <Lightbox src={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}
