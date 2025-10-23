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

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxYmVmNGJlZTcwN2RjOGVlOGM3MWMxNTYxNzZhYjFjNCIsIm5iZiI6MTc2MTEzMzc3OS4zNTEsInN1YiI6IjY4ZjhjNGQzODZhYzQ0Mjk4NmNhYzY5OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7w0Tgx1v-gG4nwa37DjWk6xB89_aYFLWEAd2FWCUxxQ'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));
