type CitiesProps = {
  selectLocation: (value: string) => void;
};

type LocationItem = {
  id: string;
  country: string;
  city: string;
  weather: string;
};

const locations: LocationItem[] = [
  { id: "1", country: "China", city: "Beijing", weather: "Cloudy" },
  { id: "2", country: "US", city: "California", weather: "Windly" },
  { id: "3", country: "Arab Emirates", city: "Dubai", weather: "Mostly Sunny" },
  {
    id: "4",
    country: "Canada",
    city: "Charlottetown",
    weather: "Light SnowShower",
  },
];

export const Cities: React.FC<CitiesProps> = ({ selectLocation }) => {
  return (
    <div className="w-full xl:w-[297px] shrink-0 min-w-0">
      <h1 className="city-text-primary text-[16px]/[20px] font-medium mb-5 sm:mb-[32px]">
        Other Cities
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4 sm:gap-5 xl:gap-[31px]">
        {locations.map((location) => (
          <li
            key={location.id}
            onClick={() => selectLocation(location.city)}
            className="w-full flex flex-col gap-[10px] py-[16px] px-[24px] rounded-[15px] city-card cursor-pointer"
          >
            <span className="text-[14px]/[17px] city-text-secondary font-normal">
              {location.country}
            </span>

            <span className="text-[20px]/[24px] city-text-primary font-normal">
              {location.city}
            </span>

            <span className="city-text-primary text-[14px]/[17px] font-normal">
              {location.weather}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
