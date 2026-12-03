const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export const request = (params: Record<string, string>) => {
  const searchParms = new URLSearchParams(params);

  return fetch(`${BASE_URL}?${searchParms}`).then((response) => {
    return response.json();
  });
};