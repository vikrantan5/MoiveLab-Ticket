import React, { useState, useEffect } from 'react';
import { Clock, Star, Calendar } from 'lucide-react';
import { Movie } from '../types';
import { movieApi } from '../utils/api';

interface MovieGridProps {
  onMovieSelect: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ onMovieSelect }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setMovies(movieApi.getAll());
  }, []);

  const filteredMovies = movies.filter(movie => {
    if (filter === 'all') return true;
    return movie.genre.some(g => g.toLowerCase().includes(filter.toLowerCase()));
  });

  const genres = ['all', 'action', 'comedy', 'drama', 'thriller', 'animation'];

  return (
    <section id="movies" className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Now Playing</h2>
        
        {/* Genre Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => setFilter(genre)}
              className={`px-4 py-2 rounded-full font-medium transition-colors capitalize ${
                filter === genre
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMovies.map(movie => (
            <div
              key={movie.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group transform hover:-translate-y-2"
              onClick={() => onMovieSelect(movie)}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-64 sm:h-72 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-black bg-opacity-80 text-white px-3 py-1 rounded-full flex items-center space-x-1 backdrop-blur-sm">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm">{movie.rating}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    View Details
                  </button>
                </div>
              </div>
              
              <div className="p-4 sm:p-5">
                <h3 className="font-bold text-lg mb-2 line-clamp-1">{movie.title}</h3>
                
                <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{movie.duration} min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(movie.releaseDate).getFullYear()}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {movie.genre.slice(0, 2).map(g => (
                    <span
                      key={g}
                      className="px-2 py-1 bg-red-50 text-red-600 rounded-full text-xs font-medium"
                    >
                      {g}
                    </span>
                  ))}
                </div>
                
                <p className="text-gray-700 text-sm line-clamp-2 mb-3">
                  {movie.description}
                </p>
                
                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg transition-all duration-200 font-medium transform hover:scale-105 active:scale-95">
                  Book Tickets
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredMovies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No movies found for the selected genre.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MovieGrid;