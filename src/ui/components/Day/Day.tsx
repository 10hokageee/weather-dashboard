import { getWeatherIcon } from "../../../services/getIconWeather";

type DayProps = {
  date: string;
  minTemperature: number;
  maxTemperature: number;
  weatherCode: number;
  isDay: boolean;
  isSelected: boolean;
  onSelect: () => void;
  apparentTemperature: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  humidity: number;
  sunrise: string;
  sunset: string;
};

export const Day: React.FC<DayProps> = ({
  date,
  minTemperature,
  maxTemperature,
  weatherCode,
  isDay,
  isSelected,
  onSelect,
  apparentTemperature,
  windDirection,
  windSpeed,
  pressure,
  sunrise,
  sunset,
  humidity,
}) => {
  return (
    <li onClick={onSelect} className="shrink-0 cursor-pointer">
      {isSelected ? (
        <div className="day-selected w-[230px] sm:w-[257px] rounded-[25px] min-h-[264px] h-auto">
          <div className="day-selected-header flex justify-between px-[14px] py-[18px] rounded-t-[25px] text-[#0F0F11]">
            <span className="text-[16px]/[20px] font-semibold">{date}</span>
          </div>

          <div className="px-[14px] py-[11px]">
            <div className="flex w-full justify-between items-center">
              <span className="day-text-primary font-semibold text-[32px] sm:text-[36px]/[44px]">
                {Math.floor(maxTemperature)}&deg;
              </span>

              <img
                width="66"
                height="53"
                src={`weather-icons/${getWeatherIcon(weatherCode, isDay)}`}
                alt="Weather icon"
                className="max-w-[66px] object-contain"
              />
            </div>

            <ul className="grid gap-x-3 sm:gap-x-[19px] grid-cols-2 items-center">
              <div className="flex flex-col gap-[4px] text-[11px] sm:text-[12px]/[150.5%] h-full">
                <li className="day-text-secondary">
                  Real Feel{" "}
                  <span className="day-text-primary font-semibold">
                    {apparentTemperature}&deg;
                  </span>
                </li>

                <li className="day-text-secondary">
                  Wind {windDirection}.{" "}
                  <span className="day-text-primary font-semibold">
                    {windSpeed}km/h
                  </span>
                </li>

                <li className="day-text-secondary">
                  Pressure{" "}
                  <span className="day-text-primary font-semibold">
                    {pressure}MB
                  </span>
                </li>

                <li className="day-text-secondary">
                  Humidity{" "}
                  <span className="day-text-primary font-semibold">
                    {humidity}%
                  </span>
                </li>
              </div>

              <div className="flex flex-col gap-[4px] text-[11px] sm:text-[12px]/[150.5%]">
                <li className="day-text-secondary">
                  Sunrise{" "}
                  <span className="day-text-primary font-semibold">
                    {sunrise}AM
                  </span>
                </li>

                <li className="day-text-secondary">
                  Sunset{" "}
                  <span className="day-text-primary font-semibold">
                    {sunset}
                  </span>
                </li>
              </div>
            </ul>
          </div>
        </div>
      ) : (
        <div className="day-compact flex flex-col items-center rounded-[30px] shrink-0 w-[76px] sm:max-w-24 sm:w-full h-[264px] px-3 sm:px-5.75 pt-3.25 pb-7.25 relative after:content-[''] after:absolute after:w-full after:h-[1px] after:bg-[#39393A] after:top-[49px] after:left-0">
          <div className="mb-[44px]">
            <span className="day-text-primary block text-[16px]/[20px] font-semibold">
              {date}
            </span>
          </div>

          <img
            className="mb-[30px] object-contain"
            width="50"
            height="50"
            src={`weather-icons/${getWeatherIcon(weatherCode, isDay)}`}
            alt="Weather Icon"
          />

          <span className="day-text-primary font-semibold text-[28px] sm:text-[32px]/[39px]">
            {Math.floor(maxTemperature)}&deg;
          </span>

          <span className="day-text-secondary font-semibold text-[28px] sm:text-[32px]/[39px]">
            {Math.floor(minTemperature)}&deg;
          </span>
        </div>
      )}
    </li>
  );
};
