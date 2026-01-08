export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  origin: { name: string };
  location: { name: string };
}

export interface ApiResponse {
  results: Character[];
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
}

export interface Stats {
  total: number;
  alive: number;
  dead: number;
  unknown: number;
}


export interface CharacterCardProps {
  name: string;
  status: string;
  species: string;
  image: string;
  onClick?: () => void;
}
