import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Movie, ShowTime } from './types';
import { initializeMockData } from './utils/mockData';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieGrid from './components/MovieGrid';
import MovieDetails from './components/MovieDetails';
import SeatSelection from './components/SeatSelection';
import BookingConfirmation from './components/BookingConfirmation';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';

type AppState = 
  | 'home'
  | 'movie-details'
  | 'seat-selection'
  | 'booking-confirmation'
  | 'admin';

function AppContent() {
  const [currentState, setCurrentState] = useState<AppState>('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedShowtime, setSelectedShowtime] = useState<ShowTime | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    initializeMockData();
  }, []);

  // Listen for hash changes to handle navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash === 'admin' && user?.role === 'admin') {
        setCurrentState('admin');
      } else if (hash === 'home' || !hash) {
        setCurrentState('home');
        setSelectedMovie(null);
        setSelectedShowtime(null);
        setBookingId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check initial hash

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [user]);

  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
    setCurrentState('movie-details');
  };

  const handleBooking = (movie: Movie, showtime: ShowTime) => {
    setSelectedMovie(movie);
    setSelectedShowtime(showtime);
    setCurrentState('seat-selection');
  };

  const handleBookingComplete = (id: string) => {
    setBookingId(id);
    setCurrentState('booking-confirmation');
  };

  const handleBackToHome = () => {
    setCurrentState('home');
    setSelectedMovie(null);
    setSelectedShowtime(null);
    setBookingId(null);
    window.location.hash = 'home';
  };

  const handleBackFromMovieDetails = () => {
    setCurrentState('home');
    setSelectedMovie(null);
  };

  const handleBackFromSeatSelection = () => {
    setCurrentState('movie-details');
    setSelectedShowtime(null);
  };

  const handleAdminAccess = () => {
    if (user?.role === 'admin') {
      setCurrentState('admin');
      window.location.hash = 'admin';
    }
  };

  const renderContent = () => {
    switch (currentState) {
      case 'admin':
        return user?.role === 'admin' ? (
          <AdminDashboard onBack={handleBackToHome} />
        ) : (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <p className="text-xl text-gray-600">Access Denied</p>
          </div>
        );

      case 'movie-details':
        return selectedMovie ? (
          <MovieDetails
            movie={selectedMovie}
            onBack={handleBackFromMovieDetails}
            onBooking={handleBooking}
          />
        ) : null;

      case 'seat-selection':
        return selectedMovie && selectedShowtime ? (
          <SeatSelection
            movie={selectedMovie}
            showtime={selectedShowtime}
            onBack={handleBackFromSeatSelection}
            onBookingComplete={handleBookingComplete}
          />
        ) : null;

      case 'booking-confirmation':
        return bookingId ? (
          <BookingConfirmation
            bookingId={bookingId}
            onHome={handleBackToHome}
          />
        ) : null;

      default:
        return (
          <div>
            <Hero onMovieSelect={handleMovieSelect} />
            <MovieGrid onMovieSelect={handleMovieSelect} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentState === 'home' && (
        <Header onAuthClick={() => setShowAuthModal(true)} />
      )}
      
      {renderContent()}

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;