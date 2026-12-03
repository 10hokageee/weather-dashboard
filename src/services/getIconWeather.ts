export const getWeatherIcon = (code: number, isDay: boolean) => {
  if (code === 0) {
    return isDay ? "sunny.svg" : "clear-night.svg";
  }

  if (code === 1) {
    return isDay
      ? "cloudy-clear-at-times.svg"
      : "cloudy-clear-at times-night.svg";
  }

  if (code === 2) {
    return isDay ? "party-cloudy.svg" : "partly-cloudy-night.svg";
  }

  if (code === 3) {
    return "cloudy.svg";
  }

  if (code === 45 || code === 48) {
    return "fog.svg";
  }

  if (code === 51 || code === 53) {
    return isDay ? "drizzle-and-sun.svg" : "drizzle-night.svg";
  }

  if (code === 55 || code === 56 || code === 57) {
    return "drizzle.svg";
  }

  if (code === 61 || code === 63) {
    return isDay ? "rain-and-sun.svg" : "rain-night.svg";
  }

  if (code === 65 || code === 66 || code === 67) {
    return "heavy-rain.svg";
  }

  if (code === 71 || code === 73) {
    return "snow.svg";
  }

  if (code === 75 || code === 77) {
    return "blizzard.svg";
  }

  if (code === 80 || code === 81) {
    return isDay ? "scatterad-showers.svg" : "scatterad-showers-night.svg";
  }

  if (code === 82) {
    return "heavy-rain.svg";
  }

  if (code === 85 || code === 86) {
    return "blowing-snow.svg";
  }

  if (code === 95) {
    return "scatterad-thunderstorm.svg";
  }

  if (code === 96) {
    return "rain-and-thunderstorm.svg";
  }

  if (code === 99) {
    return "sever-thunderstorm.svg";
  }

  return "cloudy.svg";
};
