import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import { 
  Trip, 
  TripStop, 
  Activity, 
  City, 
  User,
  cities as mockCities,
  activities as mockActivities,
  sampleTrips,
  currentUser as mockUser
} from "@/data/mockData";

// Extended types for the global state
export interface DayPlan {
  date: string;
  stopId: string;
  activities: string[];
}

export interface CommunityTrip extends Trip {
  authorId: string;
  authorName: string;
  authorAvatar: string;
  likes: number;
  likedByCurrentUser: boolean;
  copiedCount: number;
}

interface TripState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Trips
  trips: Trip[];
  communityTrips: CommunityTrip[];
  
  // Reference Data
  cities: City[];
  activities: Activity[];
  
  // UI State
  selectedTrip: Trip | null;
  isLoading: boolean;
  
  // Active trip for adding activities
  activeTripId: string | null;
}

type TripAction =
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_AUTHENTICATED"; payload: boolean }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_TRIPS"; payload: Trip[] }
  | { type: "ADD_TRIP"; payload: Trip }
  | { type: "UPDATE_TRIP"; payload: Trip }
  | { type: "DELETE_TRIP"; payload: string }
  | { type: "SET_SELECTED_TRIP"; payload: Trip | null }
  | { type: "SET_ACTIVE_TRIP_ID"; payload: string | null }
  | { type: "ADD_STOP_TO_TRIP"; payload: { tripId: string; stop: TripStop } }
  | { type: "UPDATE_STOP"; payload: { tripId: string; stop: TripStop } }
  | { type: "REMOVE_STOP"; payload: { tripId: string; stopId: string } }
  | { type: "REORDER_STOPS"; payload: { tripId: string; stops: TripStop[] } }
  | { type: "ADD_ACTIVITY_TO_STOP"; payload: { tripId: string; stopId: string; activityId: string } }
  | { type: "REMOVE_ACTIVITY_FROM_STOP"; payload: { tripId: string; stopId: string; activityId: string } }
  | { type: "REORDER_ACTIVITIES"; payload: { tripId: string; stopId: string; activities: string[] } }
  | { type: "TOGGLE_TRIP_PUBLIC"; payload: string }
  | { type: "LIKE_COMMUNITY_TRIP"; payload: string }
  | { type: "COPY_COMMUNITY_TRIP"; payload: CommunityTrip }
  | { type: "UPDATE_USER"; payload: Partial<User> }
  | { type: "TOGGLE_SAVED_DESTINATION"; payload: string };

const initialState: TripState = {
  user: mockUser,
  isAuthenticated: false,
  trips: sampleTrips,
  communityTrips: sampleTrips
    .filter(t => t.isPublic)
    .map(t => ({
      ...t,
      authorId: "user1",
      authorName: "Alex Traveler",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      likes: Math.floor(Math.random() * 100) + 10,
      likedByCurrentUser: false,
      copiedCount: Math.floor(Math.random() * 50) + 5,
    })),
  cities: mockCities,
  activities: mockActivities,
  selectedTrip: null,
  isLoading: false,
  activeTripId: null,
};

function tripReducer(state: TripState, action: TripAction): TripState {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    
    case "SET_AUTHENTICATED":
      return { ...state, isAuthenticated: action.payload };
    
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    
    case "SET_TRIPS":
      return { ...state, trips: action.payload };
    
    case "ADD_TRIP":
      return { ...state, trips: [...state.trips, action.payload] };
    
    case "UPDATE_TRIP":
      return {
        ...state,
        trips: state.trips.map(t => t.id === action.payload.id ? action.payload : t),
        selectedTrip: state.selectedTrip?.id === action.payload.id ? action.payload : state.selectedTrip,
      };
    
    case "DELETE_TRIP":
      return {
        ...state,
        trips: state.trips.filter(t => t.id !== action.payload),
        selectedTrip: state.selectedTrip?.id === action.payload ? null : state.selectedTrip,
      };
    
    case "SET_SELECTED_TRIP":
      return { ...state, selectedTrip: action.payload };
    
    case "SET_ACTIVE_TRIP_ID":
      return { ...state, activeTripId: action.payload };
    
    case "ADD_STOP_TO_TRIP": {
      const { tripId, stop } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t => 
          t.id === tripId 
            ? { ...t, stops: [...t.stops, stop] }
            : t
        ),
      };
    }
    
    case "UPDATE_STOP": {
      const { tripId, stop } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t =>
          t.id === tripId
            ? { ...t, stops: t.stops.map(s => s.id === stop.id ? stop : s) }
            : t
        ),
      };
    }
    
    case "REMOVE_STOP": {
      const { tripId, stopId } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t =>
          t.id === tripId
            ? { ...t, stops: t.stops.filter(s => s.id !== stopId) }
            : t
        ),
      };
    }
    
    case "REORDER_STOPS": {
      const { tripId, stops } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t =>
          t.id === tripId ? { ...t, stops } : t
        ),
      };
    }
    
    case "ADD_ACTIVITY_TO_STOP": {
      const { tripId, stopId, activityId } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t =>
          t.id === tripId
            ? {
                ...t,
                stops: t.stops.map(s =>
                  s.id === stopId
                    ? { ...s, activities: [...s.activities, activityId] }
                    : s
                ),
              }
            : t
        ),
      };
    }
    
    case "REMOVE_ACTIVITY_FROM_STOP": {
      const { tripId, stopId, activityId } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t =>
          t.id === tripId
            ? {
                ...t,
                stops: t.stops.map(s =>
                  s.id === stopId
                    ? { ...s, activities: s.activities.filter(a => a !== activityId) }
                    : s
                ),
              }
            : t
        ),
      };
    }
    
    case "REORDER_ACTIVITIES": {
      const { tripId, stopId, activities } = action.payload;
      return {
        ...state,
        trips: state.trips.map(t =>
          t.id === tripId
            ? {
                ...t,
                stops: t.stops.map(s =>
                  s.id === stopId ? { ...s, activities } : s
                ),
              }
            : t
        ),
      };
    }
    
    case "TOGGLE_TRIP_PUBLIC": {
      const tripId = action.payload;
      const updatedTrips = state.trips.map(t =>
        t.id === tripId ? { ...t, isPublic: !t.isPublic } : t
      );
      const trip = updatedTrips.find(t => t.id === tripId);
      
      let updatedCommunityTrips = state.communityTrips;
      if (trip?.isPublic) {
        // Add to community
        const communityTrip: CommunityTrip = {
          ...trip,
          authorId: state.user?.id || "unknown",
          authorName: state.user?.name || "Unknown",
          authorAvatar: state.user?.avatar || "",
          likes: 0,
          likedByCurrentUser: false,
          copiedCount: 0,
        };
        updatedCommunityTrips = [...state.communityTrips, communityTrip];
      } else {
        // Remove from community
        updatedCommunityTrips = state.communityTrips.filter(t => t.id !== tripId);
      }
      
      return {
        ...state,
        trips: updatedTrips,
        communityTrips: updatedCommunityTrips,
      };
    }
    
    case "LIKE_COMMUNITY_TRIP": {
      const tripId = action.payload;
      return {
        ...state,
        communityTrips: state.communityTrips.map(t =>
          t.id === tripId
            ? {
                ...t,
                likes: t.likedByCurrentUser ? t.likes - 1 : t.likes + 1,
                likedByCurrentUser: !t.likedByCurrentUser,
              }
            : t
        ),
      };
    }
    
    case "COPY_COMMUNITY_TRIP": {
      const sourceTripId = action.payload.id;
      const newTrip: Trip = {
        ...action.payload,
        id: `trip-${Date.now()}`,
        name: `${action.payload.name} (Copy)`,
        isPublic: false,
      };
      
      return {
        ...state,
        trips: [...state.trips, newTrip],
        communityTrips: state.communityTrips.map(t =>
          t.id === sourceTripId
            ? { ...t, copiedCount: t.copiedCount + 1 }
            : t
        ),
      };
    }
    
    case "UPDATE_USER":
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    
    case "TOGGLE_SAVED_DESTINATION": {
      if (!state.user) return state;
      const cityId = action.payload;
      const savedDestinations = state.user.savedDestinations.includes(cityId)
        ? state.user.savedDestinations.filter(id => id !== cityId)
        : [...state.user.savedDestinations, cityId];
      
      return {
        ...state,
        user: { ...state.user, savedDestinations },
      };
    }
    
    default:
      return state;
  }
}

interface TripContextValue extends TripState {
  dispatch: React.Dispatch<TripAction>;
  
  // Helper functions
  getTripById: (id: string) => Trip | undefined;
  getCityById: (id: string) => City | undefined;
  getActivityById: (id: string) => Activity | undefined;
  getActivitiesForCity: (cityId: string) => Activity[];
  calculateTripBudget: (trip: Trip) => {
    activities: number;
    accommodation: number;
    transport: number;
    food: number;
    total: number;
    perDay: number;
  };
  
  // Actions with simulated API delay
  createTrip: (tripData: Omit<Trip, "id">) => Promise<Trip>;
  updateTrip: (trip: Trip) => Promise<void>;
  deleteTrip: (tripId: string) => Promise<void>;
  addStopToTrip: (tripId: string, stop: Omit<TripStop, "id">) => Promise<void>;
  addActivityToTrip: (tripId: string, stopId: string, activityId: string) => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const TripContext = createContext<TripContextValue | undefined>(undefined);

// Simulate API delay
const simulateDelay = (ms: number = 300) => 
  new Promise(resolve => setTimeout(resolve, ms));

export function TripProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tripReducer, initialState);

  // Helper functions
  const getTripById = (id: string) => state.trips.find(t => t.id === id);
  const getCityById = (id: string) => state.cities.find(c => c.id === id);
  const getActivityById = (id: string) => state.activities.find(a => a.id === id);
  const getActivitiesForCity = (cityId: string) => 
    state.activities.filter(a => a.cityId === cityId);

  const calculateTripBudget = (trip: Trip) => {
    const totalDays = Math.ceil(
      (new Date(trip.endDate).getTime() - new Date(trip.startDate).getTime()) / 
      (1000 * 60 * 60 * 24)
    ) + 1;
    
    const activities = trip.stops.flatMap(stop =>
      stop.activities.map(actId => getActivityById(actId)?.cost || 0)
    ).reduce((sum, cost) => sum + cost, 0);
    
    const accommodation = totalDays * 120;
    const transport = trip.stops.length * 180;
    const food = totalDays * 50;
    const total = activities + accommodation + transport + food;
    
    return {
      activities,
      accommodation,
      transport,
      food,
      total,
      perDay: Math.round(total / totalDays),
    };
  };

  // Actions with simulated delays
  const createTrip = async (tripData: Omit<Trip, "id">): Promise<Trip> => {
    dispatch({ type: "SET_LOADING", payload: true });
    await simulateDelay(500);
    
    const newTrip: Trip = {
      ...tripData,
      id: `trip-${Date.now()}`,
    };
    
    dispatch({ type: "ADD_TRIP", payload: newTrip });
    dispatch({ type: "SET_LOADING", payload: false });
    
    return newTrip;
  };

  const updateTrip = async (trip: Trip): Promise<void> => {
    dispatch({ type: "SET_LOADING", payload: true });
    await simulateDelay(300);
    dispatch({ type: "UPDATE_TRIP", payload: trip });
    dispatch({ type: "SET_LOADING", payload: false });
  };

  const deleteTrip = async (tripId: string): Promise<void> => {
    dispatch({ type: "SET_LOADING", payload: true });
    await simulateDelay(300);
    dispatch({ type: "DELETE_TRIP", payload: tripId });
    dispatch({ type: "SET_LOADING", payload: false });
  };

  const addStopToTrip = async (tripId: string, stopData: Omit<TripStop, "id">): Promise<void> => {
    await simulateDelay(200);
    const stop: TripStop = {
      ...stopData,
      id: `stop-${Date.now()}`,
    };
    dispatch({ type: "ADD_STOP_TO_TRIP", payload: { tripId, stop } });
  };

  const addActivityToTrip = async (
    tripId: string, 
    stopId: string, 
    activityId: string
  ): Promise<void> => {
    await simulateDelay(200);
    dispatch({ 
      type: "ADD_ACTIVITY_TO_STOP", 
      payload: { tripId, stopId, activityId } 
    });
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true });
    await simulateDelay(800);
    
    // Simulate authentication
    if (email && password) {
      dispatch({ type: "SET_AUTHENTICATED", payload: true });
      dispatch({ type: "SET_LOADING", payload: false });
      return true;
    }
    
    dispatch({ type: "SET_LOADING", payload: false });
    return false;
  };

  const logout = () => {
    dispatch({ type: "SET_AUTHENTICATED", payload: false });
  };

  const value: TripContextValue = {
    ...state,
    dispatch,
    getTripById,
    getCityById,
    getActivityById,
    getActivitiesForCity,
    calculateTripBudget,
    createTrip,
    updateTrip,
    deleteTrip,
    addStopToTrip,
    addActivityToTrip,
    login,
    logout,
  };

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  );
}

export function useTripContext() {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error("useTripContext must be used within a TripProvider");
  }
  return context;
}
