export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Movie {
  id: string;
  title: string;
  genre: string[];
  duration: number;
  language: string;
  description: string;
  cast: string[];
  director: string;
  poster: string;
  banner: string;
  rating: number;
  releaseDate: string;
  createdAt: string;
}

export interface ShowTime {
  id: string;
  movieId: string;
  date: string;
  time: string;
  price: number;
  totalSeats: number;
  bookedSeats: string[];
  theater: string;
}

export interface Booking {
  id: string;
  userId: string;
  movieId: string;
  showTimeId: string;
  seats: string[];
  totalAmount: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}