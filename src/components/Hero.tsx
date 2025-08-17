import React, { useState, useEffect } from 'react';
import { Play, Clock, Star } from 'lucide-react';
import { Movie } from '../types';
import { movieApi } from '../utils/api';

interface HeroProps {
  onMovieSelect: (movie: Movie) => void;
}

const Hero: React.FC<HeroProps> = ({ onMovieSelect }) => {
  const [currentMovieIndex, setCurrentMovieIndex] = useState(0);
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    setMovies(movieApi.getAll().slice(0, 3));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMovieIndex((prev) => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [movies.length]);

  if (movies.length === 0) return null;

  const currentMovie = movies[currentMovieIndex];

  return (
    <div className="relative h-[400px] md:h-[600px] lg:h-[700px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%), url(${currentMovie.banner})`
        }}
      />
      
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-full mb-4 animate-pulse">
                NOW PLAYING
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {currentMovie.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-white mb-6">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="font-semibold">{currentMovie.rating}/10</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-5 w-5" />
                <span className="font-medium">{currentMovie.duration} min</span>
              </div>
              <span className="px-3 py-1 bg-red-600 rounded-full text-sm font-medium">
                {currentMovie.genre[0]}
              </span>
              <span className="px-3 py-1 bg-gray-800 bg-opacity-50 rounded-full text-sm font-medium">
                {currentMovie.language}
              </span>
            </div>
            
            <p className="text-white text-lg md:text-xl mb-8 line-clamp-3 leading-relaxed max-w-2xl">
              {currentMovie.description}
            </p>
            
            <button
              onClick={() => onMovieSelect(currentMovie)}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <Play className="h-6 w-6" />
              <span>Book Now</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentMovieIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentMovieIndex 
                ? 'bg-white scale-125' 
                : 'bg-gray-400 hover:bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;