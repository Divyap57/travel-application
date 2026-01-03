// Mock data for the travel planning app

export interface City {
  id: string;
  name: string;
  country: string;
  image: string;
  costIndex: number; // 1-5
  popularity: number;
  description: string;
}

export interface Activity {
  id: string;
  name: string;
  cityId: string;
  type: 'sightseeing' | 'food' | 'adventure' | 'culture' | 'shopping' | 'relaxation';
  duration: number; // hours
  cost: number;
  description: string;
  image: string;
}

export interface TripStop {
  id: string;
  cityId: string;
  startDate: string;
  endDate: string;
  activities: string[];
}

export interface Trip {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  stops: TripStop[];
  totalBudget: number;
  status: 'planning' | 'upcoming' | 'ongoing' | 'completed';
  isPublic: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  savedDestinations: string[];
}

export const cities: City[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    costIndex: 4,
    popularity: 95,
    description: 'The City of Light, known for the Eiffel Tower, art museums, and romantic ambiance.',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    costIndex: 4,
    popularity: 92,
    description: 'A vibrant metropolis blending ancient temples with cutting-edge technology.',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    costIndex: 2,
    popularity: 88,
    description: 'Tropical paradise with beautiful beaches, rice terraces, and spiritual temples.',
  },
  {
    id: 'nyc',
    name: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    costIndex: 5,
    popularity: 94,
    description: 'The city that never sleeps, famous for Broadway, Central Park, and iconic skyline.',
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800',
    costIndex: 3,
    popularity: 89,
    description: 'Mediterranean gem with Gaudí architecture, beaches, and vibrant nightlife.',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
    costIndex: 4,
    popularity: 91,
    description: 'Iconic Greek island with white-washed buildings and stunning sunsets.',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
    costIndex: 5,
    popularity: 87,
    description: 'Futuristic city of luxury, skyscrapers, and desert adventures.',
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
    costIndex: 3,
    popularity: 93,
    description: 'Eternal City with ancient ruins, Vatican City, and incredible cuisine.',
  },
];

export const activities: Activity[] = [
  // Paris
  { id: 'eiffel', name: 'Eiffel Tower Visit', cityId: 'paris', type: 'sightseeing', duration: 3, cost: 25, description: 'Iconic iron tower with panoramic views', image: 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=400' },
  { id: 'louvre', name: 'Louvre Museum', cityId: 'paris', type: 'culture', duration: 4, cost: 17, description: 'World\'s largest art museum', image: 'https://images.unsplash.com/photo-1565111561753-a8a0f12f7b7a?w=400' },
  { id: 'seine', name: 'Seine River Cruise', cityId: 'paris', type: 'relaxation', duration: 2, cost: 35, description: 'Scenic boat ride through Paris', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400' },
  
  // Tokyo
  { id: 'shibuya', name: 'Shibuya Crossing', cityId: 'tokyo', type: 'sightseeing', duration: 1, cost: 0, description: 'World\'s busiest pedestrian crossing', image: 'https://images.unsplash.com/photo-1532236204992-f5e85c024202?w=400' },
  { id: 'sushi', name: 'Tsukiji Sushi Experience', cityId: 'tokyo', type: 'food', duration: 2, cost: 80, description: 'Premium sushi at famous market', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400' },
  { id: 'temple', name: 'Senso-ji Temple', cityId: 'tokyo', type: 'culture', duration: 2, cost: 0, description: 'Ancient Buddhist temple in Asakusa', image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400' },
  
  // Bali
  { id: 'ubud', name: 'Ubud Rice Terraces', cityId: 'bali', type: 'sightseeing', duration: 4, cost: 15, description: 'UNESCO World Heritage rice paddies', image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400' },
  { id: 'surf', name: 'Surfing Lesson', cityId: 'bali', type: 'adventure', duration: 3, cost: 45, description: 'Learn to surf on Kuta Beach', image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400' },
  { id: 'spa', name: 'Traditional Spa', cityId: 'bali', type: 'relaxation', duration: 2, cost: 50, description: 'Balinese massage and treatments', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400' },
  
  // NYC
  { id: 'statue', name: 'Statue of Liberty', cityId: 'nyc', type: 'sightseeing', duration: 4, cost: 24, description: 'Iconic symbol of freedom', image: 'https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?w=400' },
  { id: 'broadway', name: 'Broadway Show', cityId: 'nyc', type: 'culture', duration: 3, cost: 150, description: 'World-class theater experience', image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=400' },
  { id: 'centralpark', name: 'Central Park Walk', cityId: 'nyc', type: 'relaxation', duration: 2, cost: 0, description: 'Iconic urban park oasis', image: 'https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=400' },
  
  // Barcelona
  { id: 'sagrada', name: 'Sagrada Familia', cityId: 'barcelona', type: 'sightseeing', duration: 2, cost: 26, description: 'Gaudí\'s masterpiece basilica', image: 'https://images.unsplash.com/photo-1583779457347-6a9be419bd9c?w=400' },
  { id: 'tapas', name: 'Tapas Food Tour', cityId: 'barcelona', type: 'food', duration: 3, cost: 65, description: 'Sample local Spanish cuisine', image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=400' },
  { id: 'beach', name: 'Barceloneta Beach', cityId: 'barcelona', type: 'relaxation', duration: 4, cost: 0, description: 'Sun, sand, and Mediterranean sea', image: 'https://images.unsplash.com/photo-1507619579562-f2e10da1ec86?w=400' },
];

export const sampleTrips: Trip[] = [
  {
    id: 'europe-adventure',
    name: 'European Adventure',
    description: 'A dream trip through the best of Europe',
    coverImage: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
    startDate: '2026-03-15',
    endDate: '2026-03-28',
    stops: [
      { id: 'stop1', cityId: 'paris', startDate: '2026-03-15', endDate: '2026-03-19', activities: ['eiffel', 'louvre', 'seine'] },
      { id: 'stop2', cityId: 'barcelona', startDate: '2026-03-19', endDate: '2026-03-23', activities: ['sagrada', 'tapas', 'beach'] },
      { id: 'stop3', cityId: 'rome', startDate: '2026-03-23', endDate: '2026-03-28', activities: [] },
    ],
    totalBudget: 4500,
    status: 'upcoming',
    isPublic: true,
  },
  {
    id: 'tokyo-escape',
    name: 'Tokyo Escape',
    description: 'Exploring the wonders of Japan\'s capital',
    coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    startDate: '2026-05-01',
    endDate: '2026-05-10',
    stops: [
      { id: 'stop4', cityId: 'tokyo', startDate: '2026-05-01', endDate: '2026-05-10', activities: ['shibuya', 'sushi', 'temple'] },
    ],
    totalBudget: 3200,
    status: 'planning',
    isPublic: false,
  },
  {
    id: 'bali-retreat',
    name: 'Bali Wellness Retreat',
    description: 'Relaxation and adventure in paradise',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    startDate: '2025-12-20',
    endDate: '2025-12-30',
    stops: [
      { id: 'stop5', cityId: 'bali', startDate: '2025-12-20', endDate: '2025-12-30', activities: ['ubud', 'surf', 'spa'] },
    ],
    totalBudget: 2800,
    status: 'completed',
    isPublic: true,
  },
];

export const currentUser: User = {
  id: 'user1',
  name: 'Hari',
  email: 'hari@globetrotter.com',
  avatar: 'https://ai-previews.123rf.com/ai-txt2img/600nwm/b3076964-17d8-4c41-9076-3b2932f18d80.jpg',
  savedDestinations: ['paris', 'tokyo', 'bali'],
};
