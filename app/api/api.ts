import axios from "axios";
const apiUrl = process.env.TALLY_API_URL;

export const api = axios.create({
  baseURL: apiUrl,
});
