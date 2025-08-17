import { Movie, ShowTime } from '../types';

export const initializeMockData = () => {
  // Initialize movies if not exist
  if (!localStorage.getItem('movies')) {
    const movies: Movie[] = [
      {
        id: '1',
        title: 'Guardians of the Galaxy Vol. 3',
        genre: ['Action', 'Adventure', 'Comedy'],
        duration: 150,
        language: 'English',
        description: 'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and protect one of their own.',
        cast: ['Chris Pratt', 'Zoe Saldaña', 'Dave Bautista', 'Karen Gillan'],
        director: 'James Gunn',
        poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
        banner: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rating: 8.2,
        releaseDate: '2023-05-05',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Spider-Man: Across the Spider-Verse',
        genre: ['Animation', 'Action', 'Adventure'],
        duration: 140,
        language: 'English',
        description: 'Miles Morales catapults across the multiverse, where he encounters a team of Spider-People.',
        cast: ['Shameik Moore', 'Hailee Steinfeld', 'Brian Tyree Henry'],
        director: 'Joaquim Dos Santos',
        poster: 'https://images.pexels.com/photos/436413/pexels-photo-436413.jpeg?auto=compress&cs=tinysrgb&w=400',
        banner: 'https://images.pexels.com/photos/436413/pexels-photo-436413.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rating: 8.7,
        releaseDate: '2023-06-02',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'John Wick: Chapter 4',
        genre: ['Action', 'Thriller', 'Crime'],
        duration: 169,
        language: 'English',
        description: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, he must face off against a new enemy.',
        cast: ['Keanu Reeves', 'Laurence Fishburne', 'George Georgiou'],
        director: 'Chad Stahelski',
        poster: 'https://images.pexels.com/photos/918281/pexels-photo-918281.jpg?auto=compress&cs=tinysrgb&w=400',
        banner: 'https://images.pexels.com/photos/918281/pexels-photo-918281.jpg?auto=compress&cs=tinysrgb&w=1200',
        rating: 7.8,
        releaseDate: '2023-03-24',
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        title: 'The Super Mario Bros. Movie',
        genre: ['Animation', 'Adventure', 'Comedy'],
        duration: 92,
        language: 'English',
        description: 'A plumber named Mario travels through an underground labyrinth with his brother Luigi, trying to save a captured princess.',
        cast: ['Chris Pratt', 'Anya Taylor-Joy', 'Charlie Day'],
        director: 'Aaron Horvath',
        poster: 'https://images.pexels.com/photos/2479312/pexels-photo-2479312.jpeg?auto=compress&cs=tinysrgb&w=400',
        banner: 'https://images.pexels.com/photos/2479312/pexels-photo-2479312.jpeg?auto=compress&cs=tinysrgb&w=1200',
        rating: 7.0,
        releaseDate: '2023-04-05',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('movies', JSON.stringify(movies));
  }

  // Initialize showtimes if not exist
  if (!localStorage.getItem('showtimes')) {
    const showtimes: ShowTime[] = [
      {
        id: '1',
        movieId: '1',
        date: '2024-01-15',
        time: '14:00',
        price: 12.99,
        totalSeats: 100,
        bookedSeats: ['A1', 'A2', 'B5'],
        theater: 'Screen 1'
      },
      {
        id: '2',
        movieId: '1',
        date: '2024-01-15',
        time: '17:30',
        price: 15.99,
        totalSeats: 100,
        bookedSeats: ['C3', 'C4', 'D1'],
        theater: 'Screen 1'
      },
      {
        id: '3',
        movieId: '2',
        date: '2024-01-15',
        time: '19:00',
        price: 14.99,
        totalSeats: 80,
        bookedSeats: ['E2', 'F5'],
        theater: 'Screen 2'
      },
      {
        id: '4',
        movieId: '3',
        date: '2024-01-16',
        time: '21:00',
        price: 16.99,
        totalSeats: 120,
        bookedSeats: ['A3', 'B2', 'C1'],
        theater: 'Screen 3'
      }
    ];
    localStorage.setItem('showtimes', JSON.stringify(showtimes));
  }

  // Initialize admin user if not exist
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const passwords = JSON.parse(localStorage.getItem('passwords') || '{}');
  
  if (!users.find((u: any) => u.email === 'admin@cinema.com')) {
    users.push({
      id: 'admin',
      name: 'Cinema Admin',
      email: 'admin@cinema.com',
      phone: '+1234567890',
      role: 'admin',
      createdAt: new Date().toISOString()
    });
    passwords['admin@cinema.com'] = 'admin123';
    
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('passwords', JSON.stringify(passwords));
  }
};