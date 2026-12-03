export type DailyWeather = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  sunrise: string[];
  sunset: string[];
};

export type HourlyWeather = {
  time: string[];
  is_day: number[];
  weather_code: number[];
  apparent_temperature: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  pressure_msl: number[];
  relative_humidity_2m: number[];
  precipitation_probability: number[];
  uv_index: number[];
  visibility: number[];
};
export type CurrentWeather = {
  time: string;
  temperature_2m: number;
  weather_code: number;
  is_day: number;
  wind_speed_10m: number;
  relative_humidity_2m: number;
};
export interface WeatherResponse {
  daily: DailyWeather;
  hourly: HourlyWeather;
  current: CurrentWeather;
}

export type WeatherPoint = {
  time: string;
  value: number;
  capValue: number;
};

export type WeatherBarsProps = {
  data: WeatherPoint[];
};
