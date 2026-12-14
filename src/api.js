
const API_KEY = "a671aa7f";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(term) {
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(term)}`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("No internet connection. Please check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error("The movie database is not responding. Please try again in a moment.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    if (data.Error === "Movie not found!") {
      throw new Error(`No movies found for "${term}". Try a different name.`);
    }
    if (data.Error === "Request limit reached!") {
      throw new Error("Too many searches today. Please try again tomorrow.");
    }
    throw new Error("Something went wrong with the search. Please try again.");
  }

  return data.Search;
}