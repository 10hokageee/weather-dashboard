import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store.ts";
import { Root } from "./Root.tsx";

const container = document.getElementById("root") as HTMLDivElement;

createRoot(container).render(
  <Provider store={store}>
    <Root />
  </Provider>,
);
