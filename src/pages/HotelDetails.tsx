import { useNavigate, useParams } from 'react-router-dom';

interface Room {
  id: string;
  name: string;
  price: number;
  bedType: string;
  size: string;
  amenities: string[];
  image: string;
}

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

function HotelDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock hotel data
  const hotel = {
    id: id || '1',
    name: 'Grand Plaza Hotel',
    rating: 4.8,
    reviews: 345,
    starRating: 5,
    address: '123 Champs-Élysées, Paris, France',
    description: 'Experience luxury in the heart of Paris. This 5-star hotel offers elegant rooms, exceptional service, and panoramic city views.',
    mainImage: 'https://static-dev.paraflowcontent.com/public/resource/image/fd3a69d3-667d-41c3-8689-6334004d73f5.jpeg',
    startingPrice: 320
  };

  const galleryImages = [
    'https://static-dev.paraflowcontent.com/public/resource/image/fde2a615-634f-4ea2-bb4f-dec332ced1d9.jpeg',
    'https://static-dev.paraflowcontent.com/public/resource/image/5adcb122-4768-417d-9228-e2875154cf60.jpeg',
    'https://static-dev.paraflowcontent.com/public/resource/image/4aeeafac-58d7-4c5a-a766-a12d0d96d67c.jpeg',
    'https://static-dev.paraflowcontent.com/public/resource/image/4b3ee40f-77fd-47d1-82e8-5cbd3b857532.jpeg',
    'https://static-dev.paraflowcontent.com/public/resource/image/f42dac34-51f9-4b5e-b312-6153700f13dd.jpeg'
  ];

  const rooms: Room[] = [
    {
      id: '1',
      name: 'Deluxe Room',
      price: 320,
      bedType: 'King Bed',
      size: '32 m²',
      amenities: ['Free WiFi', 'Ensuite Bath', 'Breakfast'],
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/f5de270c-b75d-4927-bb55-e5fe0653f0a1.jpeg'
    },
    {
      id: '2',
      name: 'Executive Suite',
      price: 520,
      bedType: 'King Bed',
      size: '55 m²',
      amenities: ['Free WiFi', 'Luxury Bath', 'Breakfast', 'Living Area'],
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/c35c4c0d-3f26-4319-a01e-bfcd74a92427.jpeg'
    }
  ];

  const reviews: Review[] = [
    {
      id: '1',
      name: 'Sarah M.',
      rating: 5.0,
      comment: 'Absolutely wonderful stay. The service was impeccable, and the location couldn\'t be better. The rooms are spacious and beautifully decorated.',
      avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/8a8a0bbb-fc7c-4f35-9368-5f291b4e3f74.jpeg'
    },
    {
      id: '2', 
      name: 'Robert J.',
      rating: 4.5,
      comment: 'Great location and excellent facilities. The spa treatments were outstanding. Breakfast could have more variety, but overall a fantastic hotel.',
      avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/a74b5ee1-b9f3-41b1-9f02-274ae4f37dcc.jpeg'
    }
  ];

  const facilities = [
    { icon: 'fas fa-wifi-strong', name: 'Free WiFi' },
    { icon: 'fas fa-utensils', name: 'Restaurant' },
    { icon: 'fas fa-spa', name: 'Spa & Wellness' },
    { icon: 'fas fa-water-ladder', name: 'Swimming Pool' },
    { icon: 'fas fa-dumbbell', name: 'Fitness Center' },
    { icon: 'fas fa-concierge-bell', name: 'Concierge' },
    { icon: 'fas fa-square-parking', name: 'Parking' },
    { icon: 'fas fa-business-time', name: 'Business Center' }
  ];

  const handleBackClick = () => {
    navigate('/hotels');
  };

  const handleRoomSelect = (roomId: string) => {
    navigate(`/booking/${hotel.id}/${roomId}`);
  };

  const handleBookNow = () => {
    navigate(`/booking/${hotel.id}/${rooms[0].id}`);
  };

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i key={i} 
         className={`fas fa-star text-xs ml-1`}
         style={{ color: i < count ? 'rgba(232, 163, 23, 1)' : 'rgba(138, 138, 138, 1)' }}>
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
              <p className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{hotel.name}</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="pb-20" style={{ backgroundColor: 'rgba(249, 247, 247, 1)' }}>
          {/* Hero Image */}
          <div className="relative">
            <img src={hotel.mainImage} alt={`${hotel.name} elegant luxury lobby`} className="w-full h-[250px] object-cover" />
            <div className="absolute right-4 bottom-4 pt-1 pr-2 pb-1 pl-2 bg-black bg-opacity-50">
              <p className="text-[10px] text-white">1/15</p>
            </div>
          </div>

          {/* Hotel Info */}
          <div className="bg-white pt-6 pr-6 pb-6 pl-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h1 className="text-[20px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{hotel.name}</h1>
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

            <div className="flex items-center mb-3">
              <i className="fas fa-map-marker-alt text-xs mr-2" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
              <p className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{hotel.address}</p>
            </div>

            <p className="mb-4 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{hotel.description}</p>

            <div className="flex flex-wrap gap-3">
              {facilities.slice(0, 4).map((facility, index) => (
                <div key={index} className="flex items-center">
                  <i className={`${facility.icon} text-xs mr-1`} style={{ color: 'rgba(139, 38, 53, 1)' }}></i>
                  <p className="text-[10px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{facility.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <div className="bg-white mt-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Gallery</h2>
            <div className="overflow-x-auto flex gap-4">
              {galleryImages.map((image, index) => (
                <img key={index} src={image} alt={`Hotel gallery ${index + 1}`} className="w-[120px] h-[100px] object-cover" />
              ))}
            </div>
          </div>

          {/* Available Rooms */}
          <div className="bg-white mt-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Available Rooms</h2>
            {rooms.map((room) => (
              <div key={room.id} className="mb-4 border border-solid" style={{ borderColor: 'rgba(241, 238, 238, 1)' }}>
                <img src={room.image} alt={`${room.name} with elegant furnishings`} className="w-full h-[150px] object-cover" />
                <div className="pt-4 pr-4 pb-4 pl-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{room.name}</h3>
                    <p className="text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>
                      <span>${room.price}</span>
                      <span className="text-[10px] font-normal" style={{ color: 'rgba(138, 138, 138, 1)' }}>/night</span>
                    </p>
                  </div>
                  <div className="flex items-center mt-2 mb-2">
                    <i className="fas fa-bed text-xs mr-2" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                    <p className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{room.bedType} • {room.size}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {room.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center">
                        <i className="fas fa-wifi-strong text-xs mr-1" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
                        <p className="text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>{amenity}</p>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => handleRoomSelect(room.id)}
                    className="w-full pt-2 pb-2 text-[12px] text-white"
                    style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}>
                    Select Room
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Facilities & Services */}
          <div className="bg-white mt-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Facilities & Services</h2>
            <div className="grid grid-cols-2 gap-4">
              {facilities.map((facility, index) => (
                <div key={index} className="flex items-center">
                  <i className={`${facility.icon} text-xs mr-2`} style={{ color: 'rgba(139, 38, 53, 1)' }}></i>
                  <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{facility.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Guest Reviews */}
          <div className="bg-white mt-2 pt-6 pr-6 pb-6 pl-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Guest Reviews</h2>
              <div className="flex items-center">
                <i className="fas fa-star text-xs" style={{ color: 'rgba(232, 163, 23, 1)' }}></i>
                <span className="ml-1 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{hotel.rating}</span>
                <span className="ml-1 text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>({hotel.reviews})</span>
              </div>
            </div>
            {reviews.map((review, index) => (
              <div key={review.id} className={`mb-4 pb-4 ${index < reviews.length - 1 ? 'border-b' : ''}`} 
                   style={{ borderBottomColor: 'rgba(241, 238, 238, 1)' }}>
                <div className="flex justify-between mb-1">
                  <div className="flex items-center">
                    <div className="w-8 h-8 mr-2">
                      <img src={review.avatar} alt={`${review.name} profile`} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-[12px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>{review.name}</p>
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-star text-xs" style={{ color: 'rgba(232, 163, 23, 1)' }}></i>
                    <span className="ml-1 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{review.rating}</span>
                  </div>
                </div>
                <p className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>"{review.comment}"</p>
              </div>
            ))}
            <button className="w-full pt-2 pb-2 border border-solid text-[12px]"
                    style={{ color: 'rgba(139, 38, 53, 1)', borderColor: 'rgba(139, 38, 53, 1)' }}>
              See All Reviews
            </button>
          </div>

          {/* Location */}
          <div className="bg-white mt-2 pt-6 pr-6 pb-6 pl-6">
            <h2 className="mb-4 text-[14px] font-medium" style={{ color: 'rgba(26, 26, 26, 1)' }}>Location</h2>
            <div className="w-full h-[200px] mb-4">
              <img src="https://static-dev.paraflowcontent.com/public/resource/image/4adef81f-59ed-4ef3-b8c8-af845b820fc9.jpeg" 
                   alt="Hotel location map near Champs-Élysées" className="w-full h-full object-cover" />
            </div>
            <p className="mb-2 text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>{hotel.address}</p>
            <div className="flex items-center mb-3">
              <i className="fas fa-map-marker-alt text-xs mr-2" style={{ color: 'rgba(138, 138, 138, 1)' }}></i>
              <p className="text-[12px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>1.2 km from city center</p>
            </div>
            <div className="text-[12px]" style={{ color: 'rgba(90, 90, 90, 1)' }}>
              <p className="mb-1">• 5-minute walk to Charles de Gaulle Étoile Metro</p>
              <p className="mb-1">• 10-minute walk to Arc de Triomphe</p>
              <p className="mb-1">• 20-minute walk to Eiffel Tower</p>
            </div>
          </div>
        </main>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed w-full bg-white border-t" 
           style={{ bottom: 0, left: 0, borderTopColor: 'rgba(241, 238, 238, 1)' }}>
        <div className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4">
          <div>
            <p className="text-[10px]" style={{ color: 'rgba(138, 138, 138, 1)' }}>Price starts from</p>
            <p className="text-[14px] font-medium" style={{ color: 'rgba(139, 38, 53, 1)' }}>
              <span>${hotel.startingPrice}</span>
              <span className="text-[10px] font-normal" style={{ color: 'rgba(138, 138, 138, 1)' }}>/night</span>
            </p>
          </div>
          <button 
            onClick={handleBookNow}
            className="pt-3 pr-8 pb-3 pl-8 text-[14px] font-medium text-white"
            style={{ backgroundColor: 'rgba(139, 38, 53, 1)' }}>
            Book Now
          </button>
        </div>
        <div className="flex justify-center items-center h-[34px] bg-white">
          <div className="w-[134px] h-[5px] rounded-[3px]" style={{ backgroundColor: 'rgba(231, 227, 227, 1)' }}></div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;