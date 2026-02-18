import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface CarouselProps {
  onContestSelect?: (contestId: number) => void;
}

const CarouselEspacecandidat: React.FC<CarouselProps> = ({ onContestSelect }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
     {
      id: 2,
      image: 'enseignants.jpg',
      title: '',
      description: '',
      cta: ''
    },
    {
      id: 2,
      image: 'enseignants.jpg',
      title: '',
      description: '',
      cta: ''
    },
  ];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, slides.length]);


  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-[50vh] md:h-[15rem] overflow-hidden">
      {/* Slides */}
      <div className="relative w-full h-full">
        {slides.map((slide:any, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={`/${slide.image}`}
              alt={slide.title}
              
              className="w-full h-full object-fill "
            />
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarouselEspacecandidat;