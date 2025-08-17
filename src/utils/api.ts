import { Movie, ShowTime, Booking } from '../types';

// Mock API functions that simulate backend operations

export const movieApi = {
  getAll: (): Movie[] => {
    return JSON.parse(localStorage.getItem('movies') || '[]');
  },
  
  getById: (id: string): Movie | null => {
    const movies = JSON.parse(localStorage.getItem('movies') || '[]');
    return movies.find((movie: Movie) => movie.id === id) || null;
  },
  
  create: (movie: Omit<Movie, 'id' | 'createdAt'>): Movie => {
    const movies = JSON.parse(localStorage.getItem('movies') || '[]');
    const newMovie: Movie = {
      ...movie,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    movies.push(newMovie);
    localStorage.setItem('movies', JSON.stringify(movies));
    return newMovie;
  },
  
  update: (id: string, updateData: Partial<Movie>): Movie | null => {
    const movies = JSON.parse(localStorage.getItem('movies') || '[]');
    const index = movies.findIndex((movie: Movie) => movie.id === id);
    if (index !== -1) {
      movies[index] = { ...movies[index], ...updateData };
      localStorage.setItem('movies', JSON.stringify(movies));
      return movies[index];
    }
    return null;
  },
  
  delete: (id: string): boolean => {
    const movies = JSON.parse(localStorage.getItem('movies') || '[]');
    const filteredMovies = movies.filter((movie: Movie) => movie.id !== id);
    localStorage.setItem('movies', JSON.stringify(filteredMovies));
    return true;
  }
};

export const showtimeApi = {
  getAll: (): ShowTime[] => {
    return JSON.parse(localStorage.getItem('showtimes') || '[]');
  },
  
  getByMovieId: (movieId: string): ShowTime[] => {
    const showtimes = JSON.parse(localStorage.getItem('showtimes') || '[]');
    return showtimes.filter((showtime: ShowTime) => showtime.movieId === movieId);
  },
  
  getById: (id: string): ShowTime | null => {
    const showtimes = JSON.parse(localStorage.getItem('showtimes') || '[]');
    return showtimes.find((showtime: ShowTime) => showtime.id === id) || null;
  },
  
  create: (showtime: Omit<ShowTime, 'id'>): ShowTime => {
    const showtimes = JSON.parse(localStorage.getItem('showtimes') || '[]');
    const newShowtime: ShowTime = {
      ...showtime,
      id: Date.now().toString()
    };
    showtimes.push(newShowtime);
    localStorage.setItem('showtimes', JSON.stringify(showtimes));
    return newShowtime;
  },
  
  update: (id: string, updateData: Partial<ShowTime>): ShowTime | null => {
    const showtimes = JSON.parse(localStorage.getItem('showtimes') || '[]');
    const index = showtimes.findIndex((showtime: ShowTime) => showtime.id === id);
    if (index !== -1) {
      showtimes[index] = { ...showtimes[index], ...updateData };
      localStorage.setItem('showtimes', JSON.stringify(showtimes));
      return showtimes[index];
    }
    return null;
  },
  
  delete: (id: string): boolean => {
    const showtimes = JSON.parse(localStorage.getItem('showtimes') || '[]');
    const filteredShowtimes = showtimes.filter((showtime: ShowTime) => showtime.id !== id);
    localStorage.setItem('showtimes', JSON.stringify(filteredShowtimes));
    return true;
  }
};

export const bookingApi = {
  getAll: (): Booking[] => {
    return JSON.parse(localStorage.getItem('bookings') || '[]');
  },
  
  getByUserId: (userId: string): Booking[] => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    return bookings.filter((booking: Booking) => booking.userId === userId);
  },
  
  create: (booking: Omit<Booking, 'id' | 'bookingDate'>): Booking => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking: Booking = {
      ...booking,
      id: Date.now().toString(),
      bookingDate: new Date().toISOString()
    };
    
    // Update showtime booked seats
    const showtimes = JSON.parse(localStorage.getItem('showtimes') || '[]');
    const showtimeIndex = showtimes.findIndex((s: ShowTime) => s.id === booking.showTimeId);
    if (showtimeIndex !== -1) {
      showtimes[showtimeIndex].bookedSeats = [
        ...showtimes[showtimeIndex].bookedSeats,
        ...booking.seats
      ];
      localStorage.setItem('showtimes', JSON.stringify(showtimes));
    }
    
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return newBooking;
  }
};