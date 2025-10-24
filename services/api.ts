import axios from "axios";

export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchMovies = async ({ query }: { query: string }) => {
    // if query present then 1st else second url
    // const endpoint = query ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}` :
    // `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;
    const endpoint = query ? `${TMDB_CONFIG.BASE_URL}/search/movie` : `${TMDB_CONFIG.BASE_URL}/discover/movie`
    const response = await axios.get(endpoint, {
      headers: TMDB_CONFIG.headers,
      params: query
        ? { query: encodeURIComponent(query) }
        : { sort_by: "popularity.desc" },
    });

    return response.data.results;
};