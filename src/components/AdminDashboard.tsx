import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Calendar, DollarSign, Users } from 'lucide-react';
import { Movie, ShowTime } from '../types';
import { movieApi, showtimeApi } from '../utils/api';

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'movies' | 'showtimes'>('movies');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [showtimes, setShowtimes] = useState<ShowTime[]>([]);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [editingShowtime, setEditingShowtime] = useState<ShowTime | null>(null);
  const [showMovieForm, setShowMovieForm] = useState(false);
  const [showShowtimeForm, setShowShowtimeForm] = useState(false);

  useEffect(() => {
    setMovies(movieApi.getAll());
    setShowtimes(showtimeApi.getAll());
  }, []);

  const [movieForm, setMovieForm] = useState({
    title: '',
    genre: '',
    duration: '',
    language: '',
    description: '',
    cast: '',
    director: '',
    poster: '',
    banner: '',
    rating: '',
    releaseDate: ''
  });

  const [showtimeForm, setShowtimeForm] = useState({
    movieId: '',
    date: '',
    time: '',
    price: '',
    totalSeats: '100',
    theater: ''
  });

  const resetMovieForm = () => {
    setMovieForm({
      title: '',
      genre: '',
      duration: '',
      language: '',
      description: '',
      cast: '',
      director: '',
      poster: '',
      banner: '',
      rating: '',
      releaseDate: ''
    });
    setEditingMovie(null);
    setShowMovieForm(false);
  };

  const resetShowtimeForm = () => {
    setShowtimeForm({
      movieId: '',
      date: '',
      time: '',
      price: '',
      totalSeats: '100',
      theater: ''
    });
    setEditingShowtime(null);
    setShowShowtimeForm(false);
  };

  const handleMovieSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const movieData = {
      title: movieForm.title,
      genre: movieForm.genre.split(',').map(g => g.trim()),
      duration: parseInt(movieForm.duration),
      language: movieForm.language,
      description: movieForm.description,
      cast: movieForm.cast.split(',').map(c => c.trim()),
      director: movieForm.director,
      poster: movieForm.poster,
      banner: movieForm.banner,
      rating: parseFloat(movieForm.rating),
      releaseDate: movieForm.releaseDate
    };

    if (editingMovie) {
      movieApi.update(editingMovie.id, movieData);
    } else {
      movieApi.create(movieData);
    }

    setMovies(movieApi.getAll());
    resetMovieForm();
  };

  const handleShowtimeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const showtimeData = {
      movieId: showtimeForm.movieId,
      date: showtimeForm.date,
      time: showtimeForm.time,
      price: parseFloat(showtimeForm.price),
      totalSeats: parseInt(showtimeForm.totalSeats),
      theater: showtimeForm.theater,
      bookedSeats: []
    };

    if (editingShowtime) {
      showtimeApi.update(editingShowtime.id, showtimeData);
    } else {
      showtimeApi.create(showtimeData);
    }

    setShowtimes(showtimeApi.getAll());
    resetShowtimeForm();
  };

  const deleteMovie = (id: string) => {
    if (confirm('Are you sure you want to delete this movie?')) {
      movieApi.delete(id);
      setMovies(movieApi.getAll());
    }
  };

  const deleteShowtime = (id: string) => {
    if (confirm('Are you sure you want to delete this showtime?')) {
      showtimeApi.delete(id);
      setShowtimes(showtimeApi.getAll());
    }
  };

  const editMovie = (movie: Movie) => {
    setEditingMovie(movie);
    setMovieForm({
      title: movie.title,
      genre: movie.genre.join(', '),
      duration: movie.duration.toString(),
      language: movie.language,
      description: movie.description,
      cast: movie.cast.join(', '),
      director: movie.director,
      poster: movie.poster,
      banner: movie.banner,
      rating: movie.rating.toString(),
      releaseDate: movie.releaseDate
    });
    setShowMovieForm(true);
  };

  const editShowtime = (showtime: ShowTime) => {
    setEditingShowtime(showtime);
    setShowtimeForm({
      movieId: showtime.movieId,
      date: showtime.date,
      time: showtime.time,
      price: showtime.price.toString(),
      totalSeats: showtime.totalSeats.toString(),
      theater: showtime.theater
    });
    setShowShowtimeForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <button
              onClick={onBack}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Back to Home
            </button>
          </div>
          
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('movies')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'movies'
                  ? 'border-b-2 border-red-600 text-red-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Movies
            </button>
            <button
              onClick={() => setActiveTab('showtimes')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'showtimes'
                  ? 'border-b-2 border-red-600 text-red-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Showtimes
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {activeTab === 'movies' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Manage Movies</h2>
              <button
                onClick={() => setShowMovieForm(true)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Add Movie</span>
              </button>
            </div>

            {showMovieForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">
                  {editingMovie ? 'Edit Movie' : 'Add New Movie'}
                </h3>
                
                <form onSubmit={handleMovieSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <input
                      type="text"
                      value={movieForm.title}
                      onChange={(e) => setMovieForm({...movieForm, title: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Genre (comma separated)</label>
                    <input
                      type="text"
                      value={movieForm.genre}
                      onChange={(e) => setMovieForm({...movieForm, genre: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="Action, Adventure, Comedy"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      value={movieForm.duration}
                      onChange={(e) => setMovieForm({...movieForm, duration: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Language</label>
                    <input
                      type="text"
                      value={movieForm.language}
                      onChange={(e) => setMovieForm({...movieForm, language: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      value={movieForm.description}
                      onChange={(e) => setMovieForm({...movieForm, description: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 h-24"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Cast (comma separated)</label>
                    <input
                      type="text"
                      value={movieForm.cast}
                      onChange={(e) => setMovieForm({...movieForm, cast: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Director</label>
                    <input
                      type="text"
                      value={movieForm.director}
                      onChange={(e) => setMovieForm({...movieForm, director: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Poster URL</label>
                    <input
                      type="url"
                      value={movieForm.poster}
                      onChange={(e) => setMovieForm({...movieForm, poster: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Banner URL</label>
                    <input
                      type="url"
                      value={movieForm.banner}
                      onChange={(e) => setMovieForm({...movieForm, banner: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Rating (0-10)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={movieForm.rating}
                      onChange={(e) => setMovieForm({...movieForm, rating: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Release Date</label>
                    <input
                      type="date"
                      value={movieForm.releaseDate}
                      onChange={(e) => setMovieForm({...movieForm, releaseDate: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div className="md:col-span-2 flex space-x-4">
                    <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
                    >
                      {editingMovie ? 'Update' : 'Add'} Movie
                    </button>
                    <button
                      type="button"
                      onClick={resetMovieForm}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid gap-4">
              {movies.map(movie => (
                <div key={movie.id} className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-16 h-24 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{movie.title}</h3>
                    <p className="text-gray-600">{movie.genre.join(', ')}</p>
                    <p className="text-sm text-gray-500">
                      {movie.duration} min • {movie.language} • Rating: {movie.rating}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => editMovie(movie)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => deleteMovie(movie.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'showtimes' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Manage Showtimes</h2>
              <button
                onClick={() => setShowShowtimeForm(true)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Add Showtime</span>
              </button>
            </div>

            {showShowtimeForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">
                  {editingShowtime ? 'Edit Showtime' : 'Add New Showtime'}
                </h3>
                
                <form onSubmit={handleShowtimeSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Movie</label>
                    <select
                      value={showtimeForm.movieId}
                      onChange={(e) => setShowtimeForm({...showtimeForm, movieId: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    >
                      <option value="">Select a movie</option>
                      {movies.map(movie => (
                        <option key={movie.id} value={movie.id}>
                          {movie.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <input
                      type="date"
                      value={showtimeForm.date}
                      onChange={(e) => setShowtimeForm({...showtimeForm, date: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Time</label>
                    <input
                      type="time"
                      value={showtimeForm.time}
                      onChange={(e) => setShowtimeForm({...showtimeForm, time: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={showtimeForm.price}
                      onChange={(e) => setShowtimeForm({...showtimeForm, price: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Total Seats</label>
                    <input
                      type="number"
                      min="1"
                      value={showtimeForm.totalSeats}
                      onChange={(e) => setShowtimeForm({...showtimeForm, totalSeats: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Theater</label>
                    <input
                      type="text"
                      value={showtimeForm.theater}
                      onChange={(e) => setShowtimeForm({...showtimeForm, theater: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="Screen 1"
                      required
                    />
                  </div>

                  <div className="md:col-span-2 flex space-x-4">
                    <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
                    >
                      {editingShowtime ? 'Update' : 'Add'} Showtime
                    </button>
                    <button
                      type="button"
                      onClick={resetShowtimeForm}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid gap-4">
              {showtimes.map(showtime => {
                const movie = movies.find(m => m.id === showtime.movieId);
                return (
                  <div key={showtime.id} className="bg-white rounded-lg shadow-md p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {movie?.title || 'Unknown Movie'}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{showtime.date}</span>
                          </div>
                          <span>{showtime.time}</span>
                          <span>{showtime.theater}</span>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="h-4 w-4" />
                            <span>₹{showtime.price}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>
                              {showtime.totalSeats - showtime.bookedSeats.length} / {showtime.totalSeats} available
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => editShowtime(showtime)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => deleteShowtime(showtime.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;