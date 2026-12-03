import classNames from "classnames";
import { MapPin, Moon, Search, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHook";
import { actions as themeActions } from "../../../features/themeSlice";
import { actions as searchActions } from "../../../features/searchCitySlice";

export const Header = () => {
  const theme = useAppSelector((state) => state.theme);
  const search = useAppSelector((state) => state.search.search);
  const dispatch = useAppDispatch();

  const geocodingResult = useAppSelector(
    (state) => state.search.geocodingResult,
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!search.trim().toLowerCase()) {
      return;
    }

    dispatch(searchActions.setCity(search.trim().toLowerCase()));
  };

  return (
    <header className="header py-4 sm:py-5 lg:py-6.5">
      <div className="max-w-348 w-full px-4 sm:px-6 my-0 mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center justify-between gap-3 w-full sm:w-auto">
            {geocodingResult && (
              <span className="relative flex items-center min-w-0">
                <MapPin
                  size="20px"
                  className="header-icon absolute left-0 top-1/2 -translate-y-1/2 shrink-0"
                />

                <span className="header-text block pl-7.5 text-sm sm:text-base truncate">
                  {geocodingResult?.name},{geocodingResult?.country}
                </span>
              </span>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full sm:w-auto sm:flex-1 sm:max-w-[492px]"
          >
            <div className="relative w-full">
              <label htmlFor="search" className="block w-full">
                <input
                  className="header-search rounded-[10px] w-full pr-4 py-3 pl-12 sm:pl-15 placeholder:opacity-80"
                  type="search"
                  name="search"
                  id="search"
                  placeholder="Search City"
                  value={search}
                  onChange={(e) =>
                    dispatch(searchActions.setSearch(e.target.value))
                  }
                />

                <span className="absolute left-4 sm:left-7.25 top-1/2 -translate-y-1/2">
                  <Search className="header-icon" size="20px" />
                </span>
              </label>
            </div>
          </form>

          <button
            onClick={() => dispatch(themeActions.setTheme(!theme))}
            className="header-theme-button w-20 sm:w-28 h-10 sm:h-11.5 border rounded-[20px] relative shrink-0"
          >
            <span
              className={classNames(
                "header-theme-circle bg-[#D8E9F9] size-9 sm:size-10 rounded-full flex items-center justify-center absolute top-1/2 -translate-y-1/2",
                {
                  "right-1": theme,
                  "left-1": !theme,
                },
              )}
            >
              {theme ? <Moon color="#000" /> : <Sun />}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
