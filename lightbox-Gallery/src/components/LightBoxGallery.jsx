import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=600&auto=format&fit=crop&q=80", alt: "City Skyline" },
  { id: 2, src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&auto=format&fit=crop&q=80", alt: "Coffee and Laptop" },
  { id: 3, src: "https://images.unsplash.com/photo-1508923567004-3a6b8004f3d3?w=600&auto=format&fit=crop&q=80", alt: "Delicious Burger" },
  { id: 4, src: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=600&auto=format&fit=crop&q=80", alt: "Modern Architecture" },
  { id: 5, src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80", alt: "Technology Chips" },
  { id: 6, src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80", alt: "Coding on Laptop" },
  { id: 7, src: "https://images.unsplash.com/photo-1485217988980-11786ced9454?w=600&auto=format&fit=crop&q=80", alt: "Books on Shelf" },
  { id: 8, src: "https://images.unsplash.com/photo-1473181488821-2d23949a045a?w=600&auto=format&fit=crop&q=80", alt: "Travel Map" },
  { id: 9, src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80", alt: "Smiling Dog" },
  { id: 10, src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600&auto=format&fit=crop&q=80", alt: "Hot Air Balloons" },
  { id: 11, src: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=600&auto=format&fit=crop&q=80", alt: "Musical Guitar" },
  { id: 12, src: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=600&auto=format&fit=crop&q=80", alt: "Pizza on Table" },
  { id: 13, src: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600&auto=format&fit=crop&q=80", alt: "Abstract Neon Lights" },
  { id: 14, src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80", alt: "Man Portrait" },
  { id: 15, src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80", alt: "Workspace Desk" },
  { id: 16, src: "https://images.unsplash.com/photo-1475724017904-b712052c192a?w=600&auto=format&fit=crop&q=80", alt: "Car on Road" },
  { id: 17, src: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&auto=format&fit=crop&q=80", alt: "Colorful Building" },
  { id: 18, src: "https://images.unsplash.com/photo-1514516870926-20598993c8da?w=600&auto=format&fit=crop&q=80", alt: "Healthy Salad" },
  { id: 19, src: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&auto=format&fit=crop&q=80", alt: "Starry Night Sky" },
  { id: 20, src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80", alt: "Team Collaboration" },
];

export default function LightboxGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const selectThumbnail = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
    setCurrentIndex(nextIndex);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  };

  React.useEffect(() => {
    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedImage, currentIndex]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Lightbox Gallery
        </h1>
        
        {/* Grid of Images */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="aspect-square cursor-pointer group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              onClick={() => openModal(image, index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
            >
              <X size={32} />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10 p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
            >
              <ChevronLeft size={48} />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10 p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
            >
              <ChevronRight size={48} />
            </button>

            {/* Main Image Container */}
            <div className="flex-1 flex items-center justify-center p-4 pb-32">
              <div 
                className="relative cursor-pointer"
                onClick={closeModal}
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-full object-contain shadow-2xl rounded-lg"
                  style={{ maxHeight: 'calc(100vh - 200px)' }}
                />
              </div>
            </div>

            {/* Thumbnails Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 backdrop-blur-sm p-4">
              <div className="flex justify-center space-x-2 overflow-x-auto max-w-full">
                <div className="flex space-x-2">
                  {images.map((image, index) => (
                    <div
                      key={image.id}
                      className={`relative cursor-pointer flex-shrink-0 group ${
                        currentIndex === index ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => selectThumbnail(image, index)}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}