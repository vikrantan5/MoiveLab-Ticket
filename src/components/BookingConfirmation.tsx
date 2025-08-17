import React, { useState, useEffect } from 'react';
import { Check, Download, ArrowLeft, Mail, Calendar, MapPin, Clock, Users, Star } from 'lucide-react';
import { Movie, ShowTime, Booking } from '../types';
import { movieApi, showtimeApi } from '../utils/api';

interface BookingConfirmationProps {
  bookingId: string;
  onHome: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ bookingId, onHome }) => {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [showtime, setShowtime] = useState<ShowTime | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const foundBooking = bookings.find((b: Booking) => b.id === bookingId);
    
    if (foundBooking) {
      setBooking(foundBooking);
      setMovie(movieApi.getById(foundBooking.movieId));
      setShowtime(showtimeApi.getById(foundBooking.showTimeId));
      
      // Simulate email sending
      setTimeout(() => setEmailSent(true), 2000);
    }
  }, [bookingId]);

  const downloadTicket = () => {
    const ticketData = `
╔══════════════════════════════════════════════════════════════╗
║                        CINEMAX CINEMA                        ║
║                      MOVIE TICKET                           ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  Movie: ${movie?.title?.padEnd(50) || ''}║
║  Date:  ${showtime?.date?.padEnd(50) || ''}║
║  Time:  ${showtime?.time?.padEnd(50) || ''}║
║  Theater: ${showtime?.theater?.padEnd(47) || ''}║
║  Seats: ${booking?.seats.join(', ')?.padEnd(49) || ''}║
║  Total: $${booking?.totalAmount?.toFixed(2)?.padEnd(47) || ''}║
║                                                              ║
║  Booking ID: ${booking?.id?.padEnd(44) || ''}║
║  Status: CONFIRMED                                           ║
║                                                              ║
╠══════════════════════════════════════════════════════════════╣
║  IMPORTANT INSTRUCTIONS:                                     ║
║  • Arrive 15 minutes before showtime                        ║
║  • Bring valid ID for verification                          ║
║  • Present this ticket at entrance                          ║
║  • No refunds or exchanges allowed                          ║
║                                                              ║
║  Thank you for choosing CineMax!                            ║
╚══════════════════════════════════════════════════════════════╝
    `.trim();

    const blob = new Blob([ticketData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CineMax-Ticket-${bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sendEmailConfirmation = () => {
    // Simulate sending email
    alert('Confirmation email sent successfully!');
  };

  if (!booking || !movie || !showtime) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading booking details...</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Check className="h-16 w-16 text-green-600" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <Check className="h-5 w-5 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Your movie tickets have been successfully booked
          </p>
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-green-600 rounded-full mr-2 animate-pulse"></div>
            Booking ID: {booking.id}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Ticket */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Ticket Header */}
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{movie.title}</h2>
                    <div className="flex items-center space-x-4 text-red-100">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4" />
                        <span>{movie.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{movie.duration} min</span>
                      </div>
                      <span className="px-2 py-1 bg-red-800 rounded text-xs">
                        {movie.genre[0]}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">₹{booking.totalAmount.toFixed(2)}</div>
                    <div className="text-red-200 text-sm">{booking.seats.length} ticket(s)</div>
                  </div>
                </div>
              </div>

              {/* Ticket Body */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full max-w-xs rounded-lg shadow-md mx-auto md:mx-0"
                    />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center mb-3">
                        <Calendar className="h-5 w-5 text-red-600 mr-2" />
                        <h3 className="font-semibold text-gray-800">Show Details</h3>
                      </div>
                      <div className="space-y-2 text-gray-600">
                        <p className="text-lg font-medium text-gray-900">
                          {formatDate(showtime.date)}
                        </p>
                        <p className="text-2xl font-bold text-red-600">{showtime.time}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center mb-3">
                        <MapPin className="h-5 w-5 text-red-600 mr-2" />
                        <h3 className="font-semibold text-gray-800">Theater</h3>
                      </div>
                      <p className="text-lg font-medium text-gray-900">{showtime.theater}</p>
                      <p className="text-gray-600">CineMax Cinema Complex</p>
                    </div>

                    <div>
                      <div className="flex items-center mb-3">
                        <Users className="h-5 w-5 text-red-600 mr-2" />
                        <h3 className="font-semibold text-gray-800">Seats</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {booking.seats.map(seat => (
                          <span
                            key={seat}
                            className="px-4 py-2 bg-red-100 text-red-800 rounded-full font-bold text-lg"
                          >
                            {seat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* QR Code Placeholder */}
                <div className="border-t pt-6">
                  <div className="flex items-center justify-center">
                    <div className="w-32 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-200 rounded mx-auto mb-2"></div>
                        <p className="text-xs text-gray-500">QR Code</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-sm text-gray-500 mt-2">
                    Scan this code at the theater entrance
                  </p>
                </div>
              </div>

              {/* Perforated Edge Effect */}
              <div className="relative">
                <div className="absolute inset-x-0 top-0 flex justify-center">
                  <div className="flex space-x-2">
                    {Array.from({ length: 20 }, (_, i) => (
                      <div key={i} className="w-3 h-3 bg-gray-50 rounded-full -mt-1.5"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Email Status */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <Mail className="h-6 w-6 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold">Email Confirmation</h3>
              </div>
              {emailSent ? (
                <div className="flex items-center text-green-600 mb-4">
                  <Check className="h-5 w-5 mr-2" />
                  <span>Confirmation email sent!</span>
                </div>
              ) : (
                <div className="flex items-center text-gray-500 mb-4">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent mr-2"></div>
                  <span>Sending confirmation email...</span>
                </div>
              )}
              <button
                onClick={sendEmailConfirmation}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors text-sm"
              >
                Resend Email
              </button>
            </div>

            {/* Important Instructions */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h4 className="font-semibold text-yellow-800 mb-3 flex items-center">
                <div className="w-2 h-2 bg-yellow-600 rounded-full mr-2"></div>
                Important Instructions
              </h4>
              <ul className="text-sm text-yellow-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Arrive at least 15 minutes before showtime
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Bring a valid photo ID for verification
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Present this confirmation at theater entrance
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  No refunds or exchanges allowed
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Food and beverages available at concession
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={downloadTicket}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Download className="h-5 w-5" />
                <span>Download Ticket</span>
              </button>
              
              <button
                onClick={onHome}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Home</span>
              </button>
            </div>

            {/* Support */}
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-2">Need help?</p>
              <p className="text-sm font-medium text-gray-800">
                Call: (555) 123-CINE
              </p>
              <p className="text-sm text-gray-600">
                Email: support@cinemax.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;