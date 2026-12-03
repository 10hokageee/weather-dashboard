import classNames from "classnames";
import type { WeatherPeriod } from "../../../types/weatherPeriod";

type DaysNavigationProps = {
  onChangePeriod: (value: WeatherPeriod) => void;
  weatherPeriod: WeatherPeriod;
};

type Tabs = {
  label: string;
  value: WeatherPeriod;
};

export const DaysNavigation: React.FC<DaysNavigationProps> = ({
  weatherPeriod,
  onChangePeriod,
}) => {
  const tabs: Tabs[] = [
    { label: "Today", value: "today" },
    { label: "Tomorrow", value: "tomorrow" },
    { label: "Next 7days", value: "next7days" },
  ];

  return (
    <div className="mb-5 sm:mb-7.5 overflow-x-auto">
      <ul className="flex gap-4 sm:gap-6 lg:gap-3.75 whitespace-nowrap">
        {tabs.map((tab) => (
          <li key={tab.value} className="shrink-0">
            <button
              onClick={() => onChangePeriod(tab.value)}
              className={classNames(
                "days-navigation-tab text-sm sm:text-base lg:text-[20px]/[24px] font-normal",
                {
                  "days-navigation-tab-active": weatherPeriod === tab.value,
                },
              )}
              type="button"
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
