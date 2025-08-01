import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface GuestInfo {
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

function BookingForm() {
  const navigate = useNavigate();
  const { hotelId } = useParams();
  
  const [guestInfo, setGuestInfo] = useState<GuestInfo>({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay' | 'card'>('wechat');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Mock booking data
  const booking = {
    hotel: 'Grand Plaza Hotel',
    address: '123 Champs-Élysées, Paris, France',
    roomType: 'Deluxe Room',
    guests: '2 Adults',
    checkIn: 'May 15, 2023 (From 14:00)',
    checkOut: 'May 18, 2023 (Until 12:00)',
    duration: '3 nights',
    roomCharge: 960,
    serviceFee: 48,
    tax: 96,
    total: 1104
  };

  const handleBackClick = () => {
    navigate(`/hotel/${hotelId}`);
  };

  const handleConfirmBooking = () => {
    if (!agreeTerms) {
      alert('Please agree to the Terms & Conditions');
      return;
    }
    
    if (!guestInfo.fullName || !guestInfo.email || !guestInfo.phone) {
      alert('Please fill in all required fields');
      return;
    }
    
    // In a real app, this would process the booking
    alert('Booking confirmed! Thank you for your reservation.');
    navigate('/');
  };

  const handleInputChange = (field: keyof GuestInfo, value: string) => {
    setGuestInfo(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex relative flex-col justify-between w-[390px] min-h-[844px]" 
         style={{ fontFamily: "'Kannada MN', 'Georgia', 'Times New Roman', 'SimSong', 'Apple Garamond', Baskerville, Times, serif", lineHeight: 1.4 }}>
      
      {/* Status Bar */}
      <div>
        <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium bg-white">
          <div className="time">9:41</div>
          <div className="text-xs flex gap-1.5">
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header className="flex justify-between items-center h-14 pr-6 pl-6 bg-white border-b" 
                style={{ paddingTop: '0.375rem', paddingBottom: '0.375rem', borderBottomColor: 'rgba(241, 238, 238, 1)' }}>
          <div className="flex items-center">
            <i className="fas fa-arrow-left mr-4 cursor-pointer" 
               style={{ color: 'rgba(90, 90, 90, 1)' }}
               onClick={handleBackClick}></i>
            <div>
              <p className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Booking Details</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="pb-20" style={{ backgroundColor: 'rgba(249, 247, 247, 1)' }}>
          
          {/* Order Summary */}
          <div className="bg-white mb-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Order Summary</h2>
            <div className="pt-4 pr-4 pb-4 pl-4 border border-solid" style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
              <h3 className="mb-2 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{booking.hotel}</h3>
              <div className="flex items-center mb-3">
                <i className="fas fa-map-marker-alt text-xs mr-2" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                <p className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{booking.address}</p>
              </div>

              <div className="border-b mb-3 pb-3" style={{ borderBottomColor: 'rgba(241, 238, 238, 1)' }}>
                <div className="flex justify-between mb-1">
                  <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Room Type:</p>
                  <p className="text-[12px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{booking.roomType}</p>
                </div>
                <div className="flex justify-between mb-1">
                  <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Guests:</p>
                  <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>{booking.guests}</p>
                </div>
              </div>

              <div className="flex justify-between mb-1">
                <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Check-in:</p>
                <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>{booking.checkIn}</p>
              </div>
              <div className="flex justify-between mb-1">
                <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Check-out:</p>
                <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>{booking.checkOut}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Duration:</p>
                <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>{booking.duration}</p>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div className="bg-white mb-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Guest Information</h2>
            
            <div className="mb-4">
              <label className="block mb-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Full Name*</label>
              <input 
                type="text" 
                placeholder="Enter your full name" 
                className="w-full pt-3 pr-3 pb-3 pl-3 border border-solid text-[12px] outline-none"
                style={{ borderColor: 'rgba(241, 238, 238, 1)' }}
                value={guestInfo.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="block mb-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Email*</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full pt-3 pr-3 pb-3 pl-3 border border-solid text-[12px] outline-none"
                style={{ borderColor: 'rgba(241, 238, 238, 1)' }}
                value={guestInfo.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="block mb-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Phone Number*</label>
              <input 
                type="tel" 
                placeholder="Enter your phone number" 
                className="w-full pt-3 pr-3 pb-3 pl-3 border border-solid text-[12px] outline-none"
                style={{ borderColor: 'rgba(241, 238, 238, 1)' }}
                value={guestInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Special Requests (Optional)</label>
              <textarea 
                placeholder="Any special requests?" 
                className="w-full h-20 pt-3 pr-3 pb-3 pl-3 border border-solid text-[12px] outline-none resize-none"
                style={{ borderColor: 'rgba(241, 238, 238, 1)' }}
                value={guestInfo.specialRequests}
                onChange={(e) => handleInputChange('specialRequests', e.target.value)}
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white mb-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Payment Method</h2>
            
            <div className="flex items-center mb-3 pt-4 pr-4 pb-4 pl-4 border border-solid" 
                 style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
              <input 
                type="radio" 
                className="mr-3" 
                checked={paymentMethod === 'wechat'}
                onChange={() => setPaymentMethod('wechat')}
              />
              <label className="flex items-center text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>
                <i className="fab fa-weixin text-lg mr-3" style={{ color: 'rgba(7, 193, 96, 1)' }}></i>
                <span>WeChat Pay</span>
              </label>
            </div>

            <div className="flex items-center mb-3 pt-4 pr-4 pb-4 pl-4 border border-solid" 
                 style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
              <input 
                type="radio" 
                className="mr-3"
                checked={paymentMethod === 'alipay'}
                onChange={() => setPaymentMethod('alipay')}
              />
              <label className="flex items-center text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>
                <i className="fab fa-alipay text-lg mr-3" style={{ color: 'rgba(22, 119, 255, 1)' }}></i>
                <span>Alipay</span>
              </label>
            </div>

            <div className="flex items-center pt-4 pr-4 pb-4 pl-4 border border-solid" 
                 style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
              <input 
                type="radio" 
                className="mr-3"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />
              <label className="flex items-center text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>
                <i className="fas fa-credit-card text-lg mr-3" style={{ color: 'rgba(90, 90, 90, 1)' }}></i>
                <span>Credit/Debit Card</span>
              </label>
            </div>
          </div>

          {/* Price Details */}
          <div className="bg-white mb-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Price Details</h2>
            
            <div className="flex justify-between mb-2">
              <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Room charge (3 nights × $320)</p>
              <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>${booking.roomCharge.toFixed(2)}</p>
            </div>
            
            <div className="flex justify-between mb-2">
              <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Service fee</p>
              <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>${booking.serviceFee.toFixed(2)}</p>
            </div>
            
            <div className="flex justify-between mb-2">
              <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Tax (10%)</p>
              <p className="text-[12px]" style={{ color: 'rgba(26, 26, 26, 1)' }}>${booking.tax.toFixed(2)}</p>
            </div>

            <div className="border-t mt-3 pt-3" style={{ borderTopColor: 'rgba(241, 238, 238, 1)' }}>
              <div className="flex justify-between">
                <p className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Total</p>
                <p className="text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>${booking.total.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-white pt-6 pr-6 pb-6 pl-6">
            <div className="flex items-start mb-6">
              <input 
                type="checkbox" 
                className="mt-1 mr-3"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>
                <span>I agree to the </span>
                <a href="#" className="underline" style={{ color: 'rgba(139, 38, 53, 1)' }}>Terms & Conditions</a>
                <span> and </span>
                <a href="#" className="underline" style={{ color: 'rgba(139, 38, 53, 1)' }}>Cancellation Policy</a>
                <span>. I understand that this reservation is non-refundable if cancelled less than 48 hours before check-in.</span>
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed w-full bg-white border-t" 
           style={{ bottom: 0, left: 0, borderTopColor: 'rgba(241, 238, 238, 1)' }}>
        <div className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4">
          <div>
            <p className="text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Total price</p>
            <p className="text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>${booking.total.toFixed(2)}</p>
          </div>
          <button 
            onClick={handleConfirmBooking}
            className="pt-3 pr-8 pb-3 pl-8 text-[14px] font-medium text-white"
            style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}>
            Confirm Booking
          </button>
        </div>
        <div className="flex justify-center items-center h-[34px] bg-white">
          <div className="w-[134px] h-[5px] rounded-[3px]" style={{ backgroundColor: 'rgba(231, 227, 227, 1)' }}></div>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;