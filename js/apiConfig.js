export const BASE_URL = "http://localhost/CineStart-FireStore/";

export const fetchConfig = async (endpoint) => {
  const response = await fetch(BASE_URL + endpoint);
  const data = await response.json();

  if (!data.success) {
    throw new Error("No se pudo obtener la información");
  }

  return data.data;
};
