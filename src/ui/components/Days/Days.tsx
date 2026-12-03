import { useEffect, useState } from "react";
import { request } from "../../../utils/meteoRequest";
import type { WeatherPoint } from "../../../types/weather";
import { Day } from "../Day/Day";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHook";
import type { WeatherPeriod } from "../../../types/weatherPeriod";
import { WeatherBars } from "../WeatherBars/WeatherBars";
import { actions as weatherActions } from "../../../features/weatherSlice";
import { DaysNavigation } from "../DaysNavigation/DaysNavigation";

type DaysProps = {
  weatherPeriod: WeatherPeriod;
  onChangePeriod: (value: WeatherPeriod) => void;
};

export const Days: React.FC<DaysProps> = ({
  weatherPeriod,
  onChangePeriod,
}) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const weather = useAppSelector((state) => state.weather.weather);
  const dispatch = useAppDispatch();
  const geocodingResult = useAppSelector(
    (state) => state.search.geocodingResult,
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect

    setTimeout(() => {
      request({
        latitude: String(geocodingResult?.latitude),
        longitude: String(geocodingResult?.longitude),
        daily:
          "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
        hourly: [
          "weather_code",
          "is_day",
          "apparent_temperature",
          "wind_speed_10m",
          "wind_direction_10m",
          "pressure_msl",
          "relative_humidity_2m",
          "precipitation_probability",
          "uv_index",
          "visibility",
        ].join(","),
        current: [
          "temperature_2m",
          "weather_code",
          "is_day",
          "wind_speed_10m",
          "relative_humidity_2m",
        ].join(","),

        timezone: "auto",
        forecast_days: "7",
      }).then((weather) => dispatch(weatherActions.setWeather(weather)));
    }, 500);
  }, [geocodingResult?.latitude, geocodingResult?.longitude]);

  if (!weather) {
    return;
  }

  const days = weather.daily;

  const defaultIndex = weatherPeriod === "tomorrow" ? 1 : 0;

  const chartDayIndex = selectedDay ?? defaultIndex;
  const chartDate = days.time[chartDayIndex];

  const rainChartData = weather.hourly.time.reduce<WeatherPoint[]>(
    (result, time, index) => {
      const hour = Number(time.slice(11, 13));
      const value = weather.hourly.precipitation_probability[index] ?? 0;
      let formattedHour;

      if (!time.startsWith(chartDate)) {
        return result;
      }

      if (hour < 10 || hour > 15) {
        return result;
      }

      if (hour === 0) {
        formattedHour = "12AM";
      } else if (hour < 12) {
        formattedHour = `${hour}AM`;
      } else if (hour === 12) {
        formattedHour = "12PM";
      } else {
        formattedHour = `${hour - 12}PM`;
      }

      result.push({
        time: formattedHour,
        value,
        capValue: Math.min(value + 15, 100),
      });

      return result;
    },
    [],
  );

  let visibleIndexes: number[];

  if (weatherPeriod === "today") {
    visibleIndexes = [0];
  } else if (weatherPeriod === "tomorrow") {
    visibleIndexes = [1];
  } else {
    visibleIndexes = days.time.map((_, index) => index);
  }

  const onSelect = (index: number) => {
    setSelectedDay(selectedDay === index ? null : index);
  };

  return (
    <div className="w-full min-w-0">
      <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-6 xl:gap-[28px]">
        <div className="w-full min-w-0">
          <DaysNavigation
            weatherPeriod={weatherPeriod}
            onChangePeriod={onChangePeriod}
          />

          <ul className="flex gap-3 sm:gap-5 lg:gap-[39px] justify-start lg:justify-between w-full max-w-[1019px] overflow-x-auto pb-3">
            {visibleIndexes.map((index) => {
              const date = days.time[index];

              const day = new Date(date + "T00:00:00");

              const dayName = day.toLocaleDateString("en-US", {
                weekday: "short",
              });

              const maxTemperature = days.temperature_2m_max[index];
              const minTemperature = days.temperature_2m_min[index];

              const hourlyIndex = weather.hourly.time.findIndex(
                (time) => time === `${date}T12:00`,
              );

              const hourly = weather.hourly;

              const apparentTemperature =
                hourly.apparent_temperature[hourlyIndex];

              const windSpeed = hourly.wind_speed_10m[hourlyIndex];
              const windDirection = hourly.wind_direction_10m[hourlyIndex];
              const pressure = hourly.pressure_msl[hourlyIndex];
              const humidity = hourly.relative_humidity_2m[hourlyIndex];

              const sunrise = days.sunrise[index];
              const sunset = days.sunset[index];

              return (
                <Day
                  key={date}
                  maxTemperature={maxTemperature}
                  minTemperature={minTemperature}
                  date={dayName}
                  weatherCode={days.weather_code[index]}
                  isDay={true}
                  isSelected={selectedDay === index}
                  onSelect={() => onSelect(index)}
                  apparentTemperature={apparentTemperature}
                  windSpeed={windSpeed}
                  windDirection={windDirection}
                  pressure={pressure}
                  humidity={humidity}
                  sunrise={sunrise}
                  sunset={sunset}
                />
              );
            })}
          </ul>
        </div>

        <div className="w-full xl:w-auto min-w-0">
          <WeatherBars data={rainChartData} />
        </div>
      </div>
    </div>
  );
};
