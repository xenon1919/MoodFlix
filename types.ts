
export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface MovieDetails extends Movie {
  overview: string;
  genres: { id: number; name: string }[];
  credits: {
    cast: { name: string; profile_path: string | null }[];
  };
}

export interface PinnedMovie {
  movie: MovieDetails;
  mood: string;
}

export const MOODS = [
  "Cozy Rainy Day",
  "Thriller Night",
  "Family Movie Time",
  "Laugh Out Loud",
  "Mind-Bending",
  "Date Night",
];
