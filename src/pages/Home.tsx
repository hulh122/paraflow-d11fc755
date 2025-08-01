import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SearchParams, Destination, Hotel } from '../types';

function Home() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState<SearchParams>({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '2 adults, 0 children, 1 room'
  });

  // Mock data based on the HTML design
  const popularDestinations: Destination[] = [
    {
      id: '1',
      name: 'Paris',
      propertiesCount: 1435,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/2add082c-fe36-4f0c-ae9f-c2f5a6af313d.jpeg'
    },
    {
      id: '2', 
      name: 'New York',
      propertiesCount: 892,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/9d75f073-1142-4f95-a46d-a4b5bbadb8cc.jpeg'
    },
    {
      id: '3',
      name: 'Tokyo', 
      propertiesCount: 753,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/fc4747b3-f95e-4467-bcf5-6247f09b2678.jpeg'
    }
  ];

  const featuredHotels: Hotel[] = [
    {
      id: '1',
      name: 'Grand Plaza Hotel',
      location: 'Paris, France',
      rating: 4.8,
      reviews: 0,
      price: 320,
      priceUnit: 'per night',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/348bb855-b2ca-4df7-86b1-344b73de61f4.jpeg',
      starRating: 5
    },
    {
      id: '2',
      name: 'Azure Bay Resort', 
      location: 'Barcelona, Spain',
      rating: 4.7,
      reviews: 0,
      price: 275,
      priceUnit: 'per night',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/a8daaf2a-a3c0-4285-8567-00b775152280.jpeg',
      starRating: 4
    }
  ];

  const handleSearch = () => {
    console.log('Searching with params:', searchParams);
    navigate('/hotels');
  };

  const handleDestinationClick = (destination: string) => {
    setSearchParams(prev => ({ ...prev, destination }));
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
        <header className="flex justify-between items-center h-14 pr-6 pl-6 bg-white" style={{ paddingTop: '0.375rem', paddingBottom: '0.375rem' }}>
          <div className="flex items-center">
            <i className="fas fa-hotel text-xl mr-2" style={{ color: 'rgba(139, 38, 53, 1)' }}></i>
            <h1 className="text-[20px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Elegant Stay</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="fas fa-map-marker-alt" style={{ color: 'rgba(90, 90, 90, 1)' }}></i>
            <i className="fas fa-user" style={{ color: 'rgba(90, 90, 90, 1)' }}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="pr-6 pl-6">
          {/* Hero Section */}
          <div className="mt-6 mb-8">
            <h2 className="text-[30px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Find your perfect stay</h2>
            <p className="mt-2 text-[14px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Book luxury accommodations worldwide</p>
          </div>

          {/* Search Form */}
          <div className="mb-8 pt-6 pr-6 pb-6 pl-6 border border-solid" 
               style={{ backgroundColor: 'rgba(249, 247, 247, 1)', borderColor: 'rgba(241, 238, 238, 1)' }}>
            
            {/* Destination */}
            <div className="mb-4">
              <label className="block mb-2 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Destination</label>
              <div className="flex items-center pt-3 pr-3 pb-3 pl-3 border border-solid bg-white" 
                   style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
                <i className="fas fa-search mr-3" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                <input 
                  type="text" 
                  className="w-full text-[14px] outline-none"
                  style={{ color: 'rgba(26, 26, 26, 1)' }}
                  placeholder="City, hotel, or destination"
                  value={searchParams.destination}
                  onChange={(e) => setSearchParams(prev => ({ ...prev, destination: e.target.value }))}
                />
              </div>
            </div>

            {/* Dates */}
            <div className="mb-4">
              <label className="block mb-2 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Dates</label>
              <div className="flex gap-4">
                <div className="grow shrink pt-3 pr-3 pb-3 pl-3 border border-solid bg-white flex-1" 
                     style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
                  <div className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Check-in</div>
                  <input 
                    type="text" 
                    className="w-full text-[14px] outline-none"
                    style={{ color: 'rgba(26, 26, 26, 1)' }}
                    placeholder="Select date"
                    value={searchParams.checkIn}
                    onChange={(e) => setSearchParams(prev => ({ ...prev, checkIn: e.target.value }))}
                  />
                </div>
                <div className="grow shrink pt-3 pr-3 pb-3 pl-3 border border-solid bg-white flex-1" 
                     style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
                  <div className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Check-out</div>
                  <input 
                    type="text" 
                    className="w-full text-[14px] outline-none"
                    style={{ color: 'rgba(26, 26, 26, 1)' }}
                    placeholder="Select date"
                    value={searchParams.checkOut}
                    onChange={(e) => setSearchParams(prev => ({ ...prev, checkOut: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div className="mb-6">
              <label className="block mb-2 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>Guests & Rooms</label>
              <div className="flex items-center pt-3 pr-3 pb-3 pl-3 border border-solid bg-white" 
                   style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
                <i className="fas fa-user mr-3" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                <input 
                  type="text" 
                  className="w-full text-[14px] outline-none"
                  style={{ color: 'rgba(26, 26, 26, 1)' }}
                  placeholder="2 adults, 0 children, 1 room"
                  value={searchParams.guests}
                  onChange={(e) => setSearchParams(prev => ({ ...prev, guests: e.target.value }))}
                />
              </div>
            </div>

            <button 
              onClick={handleSearch}
              className="w-full pt-4 pr-4 pb-4 pl-4 text-[14px] font-medium text-white"
              style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}
            >
              Search Hotels
            </button>
          </div>

          {/* Popular Destinations */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Popular Destinations</h3>
              <a href="#" className="text-[12px]" style={{ color: 'rgba(139, 38, 53, 1)' }}>View All</a>
            </div>
            <div className="overflow-x-auto flex gap-4">
              {popularDestinations.map((destination) => (
                <div key={destination.id} 
                     className="min-w-[140px] border border-solid cursor-pointer"
                     style={{ borderColor: 'rgba(241, 238, 238, 1)' }}
                     onClick={() => handleDestinationClick(destination.name)}>
                  <img src={destination.image} alt={`${destination.name} cityscape`} className="w-[140px] h-[180px] object-cover" />
                  <div className="pt-2 pr-2 pb-2 pl-2">
                    <p className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{destination.name}</p>
                    <p className="text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{destination.propertiesCount.toLocaleString()} properties</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Properties */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Featured Properties</h3>
              <a href="#" className="text-[12px]" style={{ color: 'rgba(139, 38, 53, 1)' }}>View All</a>
            </div>
            <div className="overflow-x-auto flex gap-4">
              {featuredHotels.map((hotel) => (
                <div key={hotel.id} 
                     className="min-w-[260px] border border-solid"
                     style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
                  <img src={hotel.image} alt={`${hotel.name} luxury room`} className="w-[260px] h-[180px] object-cover" />
                  <div className="pt-4 pr-4 pb-4 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{hotel.name}</p>
                      <div className="flex items-center">
                        <i className="fas fa-star text-xs" style={{ color: 'rgba(232, 163, 23, 1)' }}></i>
                        <span className="ml-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{hotel.rating}</span>
                      </div>
                    </div>
                    <p className="mb-2 text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{hotel.location}</p>
                    <p className="text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>
                      <span>${hotel.price} </span>
                      <span className="text-[10px] font-normal" style={{ color: 'rgba(138, 138, 138, 1)' }}>{hotel.priceUnit}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Special Offer */}
          <section className="mb-8">
            <div className="pt-6 pr-6 pb-6 pl-6 border border-solid" 
                 style={{ backgroundColor: 'rgba(232, 213, 216, 1)', borderColor: 'rgba(241, 238, 238, 1)' }}>
              <h3 className="mb-2 text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>Summer Escape Offer</h3>
              <p className="mb-4 text-[12px]" style={{ color: 'rgba(93, 26, 36, 1)' }}>Enjoy up to 25% off on luxury stays when you book 3+ nights</p>
              <button className="pt-2 pr-4 pb-2 pl-4 text-[12px] text-white" 
                      style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}>
                View Offers
              </button>
            </div>
          </section>
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6 border-t bg-white" 
             style={{ borderTopColor: 'rgba(241, 238, 238, 1)' }}>
          <div className="flex flex-col items-center flex-1">
            <i className="fas fa-house" style={{ color: 'rgba(139, 38, 53, 1)' }}></i>
            <span className="mt-1 text-[10px]" style={{ color: 'rgba(139, 38, 53, 1)' }}>Home</span>
          </div>
          <div className="flex flex-col items-center flex-1">
            <i className="fas fa-rectangle-list" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
            <span className="mt-1 text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Orders</span>
          </div>
          <div className="flex flex-col items-center flex-1">
            <i className="fas fa-user" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
            <span className="mt-1 text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Profile</span>
          </div>
        </nav>
        
        {/* Home indicator */}
        <div className="flex justify-center items-center h-[34px] bg-white">
          <div className="w-[134px] h-[5px] rounded-[3px]" style={{ backgroundColor: 'rgba(231, 227, 227, 1)' }}></div>
        </div>
      </div>
    </div>
  );
}

export default Home;