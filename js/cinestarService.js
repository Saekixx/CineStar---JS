import { fetchConfig } from "./apiConfig.js";

export const getCines = async () => await fetchConfig("cines");
export const getCine = async (id) => await fetchConfig(`cines/${id}`);

export const getPeliculas = async (id) => await fetchConfig(`peliculas/${id}`);
export const getPelicula = async (id) => await fetchConfig(`peliculas/${id}`);
