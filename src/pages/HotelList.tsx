import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Hotel } from '../types';

function HotelList() {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);

  // Mock hotel data based on the HTML design
  const hotels: Hotel[] = [
    {
      id: '1',
      name: 'Grand Plaza Hotel',
      location: '1.2 km from center',
      rating: 4.8,
      reviews: 345,
      price: 320,
      priceUnit: 'per night',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/4f83ebe5-16ef-4b52-b819-cc208538a88f.jpeg',
      starRating: 5
    },
    {
      id: '2', 
      name: 'Riverside Boutique Hotel',
      location: '0.8 km from center',
      rating: 4.6,
      reviews: 278,
      price: 275,
      priceUnit: 'per night',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/feda5749-429c-4336-81d1-67fe9b8b89ba.jpeg',
      starRating: 4
    },
    {
      id: '3',
      name: 'Le Petit Palace',
      location: '1.5 km from center', 
      rating: 4.5,
      reviews: 215,
      price: 245,
      priceUnit: 'per night',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/f0fb60e1-f616-4ddf-8b00-6ba1863788ef.jpeg',
      starRating: 4
    },
    {
      id: '4',
      name: 'Seine View Hotel',
      location: '2.2 km from center',
      rating: 4.3,
      reviews: 187,
      price: 185,
      priceUnit: 'per night', 
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/044168f2-78dc-46f7-957b-7cfd883356f1.jpeg',
      starRating: 3
    }
  ];

  const handleBackClick = () => {
    navigate('/');
  };

  const handleHotelClick = (hotelId: string) => {
    navigate(`/hotel/${hotelId}`);
  };

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i key={i} 
         className={`fas fa-star text-xs ml-1 ${i < count ? 'text-yellow-400' : 'text-gray-300'}`}
         style={i < count ? { color: 'rgba(232, 163, 23, 1)' } : { color: 'rgba(138, 138, 138, 1)' }}>
      </i>
    ));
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
              <p className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Paris, France</p>
              <p className="text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Jul 12 - Jul 15 · 2 adults, 1 room</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <i className="fas fa-sliders-h cursor-pointer" 
               style={{ color: 'rgba(90, 90, 90, 1)' }}
               onClick={() => setShowFilters(!showFilters)}></i>
            <i className="fas fa-map-marker-alt" style={{ color: 'rgba(90, 90, 90, 1)' }}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="pt-4 pr-6 pb-4 pl-6" style={{ backgroundColor: 'rgba(249, 247, 247, 1)' }}>
          <div className="mb-4">
            <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>245 hotels found</p>
          </div>

          {/* Hotel List */}
          <div className="flex flex-col gap-6">
            {hotels.map((hotel) => (
              <div key={hotel.id} 
                   className="bg-white border border-solid cursor-pointer"
                   style={{ borderColor: 'rgba(241, 238, 238, 1)' }}
                   onClick={() => handleHotelClick(hotel.id)}>
                <img src={hotel.image} alt={`${hotel.name} elegant luxury room`} className="w-full h-[200px] object-cover" />
                
                <div className="pt-4 pr-4 pb-4 pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{hotel.name}</h3>
                      <div className="flex items-center mt-1">
                        {renderStars(hotel.starRating)}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-star text-xs" style={{ color: 'rgba(232, 163, 23, 1)' }}></i>
                      <span className="ml-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{hotel.rating}</span>
                      <span className="ml-1 text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>({hotel.reviews})</span>
                    </div>
                  </div>

                  <div className="flex items-center mb-2">
                    <i className="fas fa-map-marker-alt text-xs mr-1" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                    <p className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{hotel.location}</p>
                  </div>

                  <div className="flex items-center mb-3">
                    <i className="fas fa-wifi-strong text-xs mr-1" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                    <p className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Free WiFi • Breakfast included</p>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Starting from</p>
                      <p className="text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>
                        <span>${hotel.price} </span>
                        <span className="text-[10px] font-normal" style={{ color: 'rgba(138, 138, 138, 1)' }}>{hotel.priceUnit}</span>
                      </p>
                    </div>
                    <button className="pt-2 pr-4 pb-2 pl-4 text-[12px] text-white"
                            style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}>
                      View Deal
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Map View Button */}
      <div className="flex flex-col mt-6">
        <div className="flex justify-center pb-4" style={{ zIndex: 10 }}>
          <button className="flex items-center pt-2 pr-4 pb-2 pl-4 text-white"
                  style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}>
            <i className="fas fa-map-marker-alt mr-2"></i>
            <span className="text-[12px]">Map View</span>
          </button>
        </div>
        
        {/* Home indicator */}
        <div className="flex justify-center items-center h-[34px] bg-white">
          <div className="w-[134px] h-[5px] rounded-[3px]" style={{ backgroundColor: 'rgba(231, 227, 227, 1)' }}></div>
        </div>
      </div>
    </div>
  );
}

export default HotelList;