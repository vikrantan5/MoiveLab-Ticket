import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, CreditCard, User, Mail, Phone } from 'lucide-react';
import { Movie, ShowTime } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { bookingApi } from '../utils/api';

interface SeatSelectionProps {
  movie: Movie;
  showtime: ShowTime;
  onBack: () => void;
  onBookingComplete: (bookingId: string) => void;
}

const SeatSelection: React.FC<SeatSelectionProps> = ({
  movie,
  showtime,
  onBack,
  onBookingComplete
}) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    email: '',
    phone: ''
  });
  const { user } = useAuth();

  const rows = 'ABCDEFGHIJ'.split('');
  const seatsPerRow = 12;

  const generateSeatId = (row: string, number: number) => `${row}${number}`;

  const isSeatBooked = (seatId: string) => showtime.bookedSeats.includes(seatId);
  const isSeatSelected = (seatId: string) => selectedSeats.includes(seatId);

  const handleSeatClick = (seatId: string) => {
    if (isSeatBooked(seatId)) return;

    setSelectedSeats(prev => 
      prev.includes(seatId)
        ? prev.filter(s => s !== seatId)
        : [...prev, seatId]
    );
  };

  const handleProceedToCheckout = () => {
    if (selectedSeats.length === 0) return;
    setShowCheckout(true);
  };

  const handlePaymentFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (formattedValue.length > 19) formattedValue = formattedValue.substring(0, 19);
    }

    // Format expiry date
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (formattedValue.length > 5) formattedValue = formattedValue.substring(0, 5);
    }

    // Format CVV
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length > 3) formattedValue = formattedValue.substring(0, 3);
    }

    setPaymentForm(prev => ({
      ...prev,
      [name]: formattedValue
    }));
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || selectedSeats.length === 0) return;

    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const booking = bookingApi.create({
        userId: user.id,
        movieId: movie.id,
        showTimeId: showtime.id,
        seats: selectedSeats,
        totalAmount: selectedSeats.length * showtime.price,
        status: 'confirmed'
      });
      
      onBookingComplete(booking.id);
    } catch (error) {
      alert('Booking failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const totalAmount = selectedSeats.length * showtime.price;
  const convenienceFee = selectedSeats.length * 1.5;
  const taxes = (totalAmount + convenienceFee) * 0.18;
  const finalAmount = totalAmount + convenienceFee + taxes;

  if (showCheckout) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <div className="flex items-center mb-6">
            <button
              onClick={() => setShowCheckout(false)}
              className="mr-4 p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Secure Checkout</h1>
              <p className="text-gray-600">Complete your booking</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-6">
                  <CreditCard className="h-6 w-6 text-blue-600 mr-2" />
                  <h2 className="text-xl font-semibold">Payment Information</h2>
                </div>

                <form onSubmit={handleBooking} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="cardholderName"
                        value={paymentForm.cardholderName}
                        onChange={handlePaymentFormChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="cardNumber"
                        value={paymentForm.cardNumber}
                        onChange={handlePaymentFormChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="1234 5678 9012 3456"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={paymentForm.expiryDate}
                        onChange={handlePaymentFormChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="MM/YY"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={paymentForm.cvv}
                        onChange={handlePaymentFormChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={paymentForm.email}
                        onChange={handlePaymentFormChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={paymentForm.phone}
                        onChange={handlePaymentFormChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="+1 (555) 123-4567"
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-600 rounded-full mr-3"></div>
                      <p className="text-sm text-blue-800">
                        Your payment information is secured with 256-bit SSL encryption
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg font-semibold mt-6 transition-colors disabled:bg-gray-400 flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <Check className="h-5 w-5" />
                        Complete Payment - ${finalAmount.toFixed(2)}
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Movie:</span>
                    <span className="font-medium">{movie.title}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Date & Time:</span>
                    <span className="font-medium">{showtime.date} • {showtime.time}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Theater:</span>
                    <span className="font-medium">{showtime.theater}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Seats:</span>
                    <span className="font-medium">{selectedSeats.join(', ')}</span>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Tickets ({selectedSeats.length}x)</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Convenience Fee</span>
                    <span>${convenienceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Taxes (18%)</span>
                    <span>${taxes.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span className="text-green-600">${finalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="mr-4 p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">{movie.title}</h1>
            <p className="text-gray-600">
              {showtime.date} • {showtime.time} • {showtime.theater}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
          {/* Screen */}
          <div className="mb-8">
            <div className="w-full max-w-4xl mx-auto">
              <div className="h-3 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded-full mb-2 shadow-inner" />
              <p className="text-center text-gray-600 text-sm font-medium">SCREEN</p>
            </div>
          </div>

          {/* Seat Map */}
          <div className="max-w-5xl mx-auto overflow-x-auto">
            <div className="min-w-max">
              {rows.map((row, rowIndex) => (
                <div key={row} className="flex items-center justify-center mb-2 md:mb-3">
                  <span className="w-8 text-center font-bold text-gray-600 mr-2 md:mr-4 text-sm md:text-base">
                    {row}
                  </span>
                  <div className="flex gap-1 md:gap-2">
                    {Array.from({ length: seatsPerRow }, (_, i) => i + 1).map(number => {
                      const seatId = generateSeatId(row, number);
                      const booked = isSeatBooked(seatId);
                      const selected = isSeatSelected(seatId);
                      const isAisle = number === 3 || number === 9;

                      return (
                        <React.Fragment key={seatId}>
                          <button
                            onClick={() => handleSeatClick(seatId)}
                            disabled={booked}
                            className={`w-6 h-6 md:w-8 md:h-8 rounded-t-lg text-xs font-medium transition-all duration-200 transform hover:scale-110 ${
                              booked
                                ? 'bg-red-200 text-red-600 cursor-not-allowed'
                                : selected
                                ? 'bg-green-600 text-white shadow-lg scale-110'
                                : 'bg-gray-200 text-gray-700 hover:bg-blue-200 hover:text-blue-800'
                            }`}
                            title={`Seat ${seatId} - ${booked ? 'Booked' : selected ? 'Selected' : 'Available'}`}
                          >
                            {number}
                          </button>
                          {isAisle && <div className="w-3 md:w-4" />}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  <span className="w-8 text-center font-bold text-gray-600 ml-2 md:ml-4 text-sm md:text-base">
                    {row}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-200 rounded-t"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-600 rounded-t"></div>
              <span>Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-200 rounded-t"></div>
              <span>Booked</span>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        {selectedSeats.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mt-6">
            <h2 className="text-xl font-bold mb-4">Booking Summary</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Movie:</span>
                  <span className="font-medium">{movie.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date & Time:</span>
                  <span className="font-medium">{showtime.date} • {showtime.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Theater:</span>
                  <span className="font-medium">{showtime.theater}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Seats:</span>
                  <span className="font-medium">{selectedSeats.join(', ')}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium">{selectedSeats.length} ticket(s)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per ticket:</span>
                  <span className="font-medium">${showtime.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total Amount:</span>
                    <span className="text-green-600">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg font-semibold mt-6 transition-colors flex items-center justify-center gap-2"
            >
              <CreditCard className="h-5 w-5" />
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeatSelection;