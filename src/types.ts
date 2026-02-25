export interface TripPreferences {
  destination: string;
  duration: number;
  budget: 'budget' | 'moderate' | 'luxury';
  interests: string[];
  travelers: 'solo' | 'couple' | 'family' | 'friends';
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
  };
}

export interface TripResponse {
  text: string;
  groundingChunks: GroundingChunk[];
}
