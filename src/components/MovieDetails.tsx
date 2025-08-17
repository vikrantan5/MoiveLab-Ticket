import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Star, Calendar, Users } from 'lucide-react';
import { Movie, ShowTime } from '../types';
import { showtimeApi } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';

interface MovieDetailsProps {
  movie: Movie;
  onBack: () => void;
  onBooking: (movie: Movie, showtime: ShowTime) => void;
}

const MovieDetails: React.FC<MovieDetailsProps> = ({ movie, onBack, onBooking }) => {
  const [showtimes, setShowtimes] = useState<ShowTime[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    setShowtimes(showtimeApi.getByMovieId(movie.id));
    // Set default date to today
    setSelectedDate(new Date().toISOString().split('T')[0]);
  }, [movie.id]);

  const availableDates = [...new Set(showtimes.map(s => s.date))].sort();
  const filteredShowtimes = showtimes.filter(s => s.date === selectedDate);

  const handleBookNow = (showtime: ShowTime) => {
    if (!user) {
      alert('Please login to book tickets');
      return;
    }
    onBooking(movie, showtime);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="relative h-64 md:h-96 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3)), url(${movie.banner})`
        }}
      >
        <div className="absolute top-4 left-4">
          <button
            onClick={onBack}
            className="bg-black bg-opacity-50 text-white p-2 rounded-lg hover:bg-opacity-70 transition-all"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {movie.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span>{movie.rating}/10</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-5 w-5" />
                <span>{movie.duration} min</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-5 w-5" />
                <span>{new Date(movie.releaseDate).getFullYear()}</span>
              </div>
              <span className="px-3 py-1 bg-red-600 rounded-full text-sm">
                {movie.language}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {movie.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Genre</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map(g => (
                      <span
                        key={g}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Director</h3>
                  <p className="text-gray-700">{movie.director}</p>
                </div>
              </div>
              
              <div className="mt-4">
                <h3 className="font-semibold text-gray-900 mb-2">Cast</h3>
                <p className="text-gray-700">{movie.cast.join(', ')}</p>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full rounded-lg mb-4"
              />
            </div>
          </div>
        </div>

        {/* Showtimes */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-2xl font-bold mb-6">Book Tickets</h2>
          
          {/* Date Selection */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Select Date</h3>
            <div className="flex gap-2 overflow-x-auto">
              {availableDates.map(date => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-colors ${
                    selectedDate === date
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {new Date(date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </button>
              ))}
            </div>
          </div>

          {/* Showtimes */}
          {filteredShowtimes.length > 0 ? (
            <div>
              <h3 className="font-semibold mb-3">Available Shows</h3>
              <div className="grid gap-3">
                {filteredShowtimes.map(showtime => (
                  <div
                    key={showtime.id}
                    className="border rounded-lg p-4 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center space-x-4 mb-2">
                        <span className="font-semibold text-lg">
                          {showtime.time}
                        </span>
                        <span className="text-gray-600">{showtime.theater}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>
                            {showtime.totalSeats - showtime.bookedSeats.length} seats available
                          </span>
                        </div>
                        <span className="font-semibold text-green-600">
                          ₹{showtime.price}
                        </span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleBookNow(showtime)}
                      disabled={showtime.bookedSeats.length >= showtime.totalSeats}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {showtime.bookedSeats.length >= showtime.totalSeats ? 'Sold Out' : 'Book Now'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No shows available for selected date.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;