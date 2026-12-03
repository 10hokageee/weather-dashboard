import { useEffect, useState } from "react";
import { Days } from "../../components/Days/Days";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHook";
import { cityRequest } from "../../../utils/cityRequest";
import { actions as searchActions } from "../../../features/searchCitySlice";
import { actions as weatherActions } from "../../../features/weatherSlice";
import type { WeatherPeriod } from "../../../types/weatherPeriod";
import { TodayOverview } from "../../components/TodayOverview/TodayOverview";
import { Cities } from "../../components/Cities/Cities";
import { request } from "../../../utils/meteoRequest";
import { Loader } from "../../components/Loader/Loader";

export const HomePage = () => {
  const city = useAppSelector((state) => state.search.city);
  const geocodingResult = useAppSelector(
    (state) => state.search.geocodingResult,
  );

  const [weatherPeriod, setWeatherPeriod] =
    useState<WeatherPeriod>("next7days");
  const [errorCityRequest, setErrorCityRequest] = useState("");
  const [loading, setLoading] = useState(false);
  const weather = useAppSelector((state) => state.weather.weather);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!city) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);

    setTimeout(() => {
      cityRequest(city)
        .then((res) => {
          dispatch(searchActions.setGeocodingResult(res));
        })
        .catch(() => setErrorCityRequest("Something went wrong!"))
        .finally(() => setLoading(false));
    }, 500);
  }, [city, dispatch]);

  useEffect(() => {
    if (!geocodingResult) {
      return;
    }

    dispatch(weatherActions.setWeather(null));

    request({
      latitude: String(geocodingResult.latitude),
      longitude: String(geocodingResult.longitude),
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
    }).then((weatherResponse) =>
      dispatch(weatherActions.setWeather(weatherResponse)),
    );
  }, [geocodingResult?.latitude, geocodingResult?.longitude]);

  const onSelectLocation = (location: string) => {
    dispatch(searchActions.setCity(location));
    dispatch(searchActions.setSearch(location));
  };

  return (
    <>
      {loading && <Loader />}

      {!loading && geocodingResult && (
        <>
          <section className="pb-4 sm:pb-6 lg:pb-[32px]">
            <div className="max-w-348 w-full px-4 sm:px-6 my-0 mx-auto">
              <div>
                {geocodingResult && (
                  <Days
                    weatherPeriod={weatherPeriod}
                    onChangePeriod={setWeatherPeriod}
                  />
                )}
              </div>
            </div>
          </section>

          <section className="pb-6 lg:pb-[26px]">
            <div className="flex flex-col xl:flex-row gap-6 xl:gap-[37px] max-w-348 w-full px-4 sm:px-6 my-0 mx-auto">
              {weather && <TodayOverview />}

              {weather && <Cities selectLocation={onSelectLocation} />}
            </div>
          </section>
        </>
      )}

      <section>
        {errorCityRequest && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg sm:text-[24px] text-center w-full px-4">
            <p className="error-text">{errorCityRequest}</p>
          </div>
        )}
      </section>

      <section>
        {!geocodingResult && !loading && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl sm:text-[32px] lg:text-[42px] font-semibold text-center w-full px-4">
            <p>Find your city.</p>
          </div>
        )}
      </section>
    </>
  );
};
