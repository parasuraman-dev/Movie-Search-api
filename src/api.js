import axios from "axios";

const API_KEY = "14e82aca";
const BASE_URL = "http://www.omdbapi.com/";

export const fetchMovies = async (searchTerm) => {
  const response = await axios.get(
    `${BASE_URL}?s=${searchTerm}&apikey=${API_KEY}`
  );
  return response.data;
};
