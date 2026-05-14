const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
}

export async function fetchTrendingMovies(): Promise<Movie[]> {
  if (!TMDB_API_KEY || TMDB_API_KEY === "YOUR_TMDB_API_KEY") {
    // Return mock data if key is missing
    return [
      {
        id: 1,
        title: "VOID STALKER",
        overview: "In the year 2099, memory is a currency. Explore the fractured timeline of the Neon Syndicate.",
        poster_path: "",
        backdrop_path: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1024",
        release_date: "2099-11-12",
        vote_average: 9.2
      }
    ];
  }

  const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`);
  const data = await response.json();
  return data.results;
}

export function getImageUrl(path: string) {
  if (path.startsWith('http')) return path;
  return `${IMAGE_BASE_URL}${path}`;
}
