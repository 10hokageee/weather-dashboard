import { useAppSelector } from "../../../hooks/reduxHook";
import { getWeatherIcon } from "../../../services/getIconWeather";

export const TodayOverview: React.FC = () => {
  const weather = useAppSelector((state) => state.weather.weather);

  if (!weather) {
    return null;
  }

  const currentHour = weather.current.time.slice(0, 13);

  const hourlyIndex = weather?.hourly.time.findIndex((time) =>
    time.startsWith(currentHour),
  );

  const uvIndex = weather?.hourly.uv_index[hourlyIndex];
  const visibility = weather?.hourly.visibility[hourlyIndex];

  const windSpeed = weather?.current.wind_speed_10m;
  const humidity = weather?.current.relative_humidity_2m;

  const weatherPicture = weather
    ? getWeatherIcon(
        weather.current.weather_code,
        Boolean(weather.current.is_day),
      )
    : "";

  return (
    <div className="w-full min-w-0">
      <h1 className="text-[20px]/[24px] font-medium mb-5 sm:mb-7.5 overview-text-primary">
        Today's Overview
      </h1>

      <ul className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-x-[38px] lg:gap-y-[30px]">
        <li className="rounded-[16px] px-4 py-5 sm:px-[14px] sm:py-[26px] flex flex-col gap-6 sm:gap-[44px] overview-card overview-text-primary min-w-0">
          <h2 className="text-[16px]/[20px] font-medium">Wind Status</h2>

          <img
            className="h-[65px] object-contain object-center"
            src="images/wind-status.svg"
            alt="Wind status icon"
          />

          <span className="font-normal">{windSpeed?.toFixed(1)} km/h</span>
        </li>

        <li className="rounded-[16px] px-4 py-5 sm:px-[14px] sm:py-[26px] flex flex-col gap-6 sm:gap-[44px] overview-text-primary overview-card min-w-0">
          <h2 className="text-[16px]/[20px] font-medium">UV Index</h2>

          <img
            className="h-[65px] object-contain object-center"
            src="images/pressure.svg"
            alt="Pressure icon"
          />

          <span className="font-normal">
            {Number.isFinite(uvIndex) ? uvIndex?.toFixed(1) : "—"}
          </span>
        </li>

        <li className="min-[480px]:col-span-2 lg:col-span-1 lg:row-span-2 relative after:absolute after:content-[''] after:rounded-[15px] after:inset-0 after:bg-[#1b1b1d]/40 rounded-[16px] px-4 py-8 sm:px-[18px] sm:py-[50px] lg:py-[73px] bg-[url(/images/city.png)] bg-center bg-no-repeat bg-cover w-full flex flex-col items-center justify-between min-h-[320px] sm:min-h-[400px] lg:min-h-[520px]">
          <p className="text-lg sm:text-[24px]/[29px] font-semibold text-[#060609] text-center z-10 bg-[#D9D9D9]/30 shadow-[0px_4px_15px_5px_rgba(0,0,0,0.25)] rounded-[15px] p-2">
            Explore global map of wind weather and ocean condition
          </p>

          <a className="text-lg sm:text-[24px]/[29px] text-[#0F0F11] px-8 sm:px-12 py-4 sm:py-6.25 rounded-[15px] bg-[#D9D9D9] z-10 text-center cursor-pointer">
            GET STARTED
          </a>
        </li>

        <li className="rounded-[16px] px-4 py-5 sm:px-[14px] sm:py-[26px] flex flex-col gap-6 sm:gap-[44px] overview-text-primary overview-card min-w-0">
          <h2 className="text-[16px]/[20px] font-medium">Humidity</h2>

          <img
            className="h-[65px] object-contain object-center"
            src={`weather-icons/${weatherPicture}`}
            alt={`${weatherPicture} icon`}
          />

          <span className="font-normal">{humidity}%</span>
        </li>

        <li className="rounded-[16px] px-4 py-5 sm:px-[14px] sm:py-[26px] flex flex-col gap-6 sm:gap-[44px] overview-card min-w-0">
          <h2 className="text-[16px]/[20px] font-medium overview-text-primary">
            Visibility
          </h2>

          <img
            className="h-[65px] object-contain object-center"
            src="images/visibility.svg"
            alt="Visibility icon"
          />

          <span className="font-normal overview-text-primary">
            {visibility != null ? `${(visibility / 1000).toFixed(1)} km` : "—"}
          </span>
        </li>
      </ul>
    </div>
  );
};
