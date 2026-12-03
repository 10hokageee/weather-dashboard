import { Header } from "./ui/modules/Header/Header";
import "./App.css";
import { useAppSelector } from "./hooks/reduxHook";
import { Outlet } from "react-router-dom";

export const App = () => {
  const theme = useAppSelector((state) => state.theme);

  return (
    <div
      data-theme={theme ? "dark" : "light"}
      className="app flex flex-col min-h-screen w-full min-w-0 relative"
    >
      <Header />

      <main className="grow w-full min-w-0">
        <Outlet />
      </main>
    </div>
  );
};
