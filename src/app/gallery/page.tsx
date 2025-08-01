'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Lightbox } from '@/components/lightbox';

const images = [
  { src: 'https://placehold.co/600x400.png', hint: 'classroom students learning', alt: 'Students engaged in a classroom discussion' },
  { src: 'https://placehold.co/400x600.png', hint: 'student science experiment', alt: 'A student conducting a science experiment in a lab' },
  { src: 'https://placehold.co/600x400.png', hint: 'school library books', alt: 'A quiet and modern school library filled with books' },
  { src: 'https://placehold.co/600x400.png', hint: 'children playing sports', alt: 'Children playing soccer on a lush green field' },
  { src: 'https://placehold.co/600x400.png', hint: 'student art class', alt: 'A student focused on painting a canvas in an art class' },
  { src: 'https://placehold.co/400x600.png', hint: 'school band performance', alt: 'The school band performing with enthusiasm on stage' },
  { src: 'https://placehold.co/600x400.png', hint: 'teacher helping student', alt: 'A teacher providing one-on-one help to a student' },
  { src: 'https://placehold.co/600x400.png', hint: 'graduation ceremony happy', alt: 'Happy students in caps and gowns at a graduation ceremony' },
  { src: 'https://placehold.co/600x400.png', hint: 'school campus exterior', alt: 'The modern and welcoming exterior of the UA Academy campus' },
  { src: 'https://placehold.co/600x400.png', hint: 'students group project', alt: 'A diverse group of students collaborating on a project' },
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
