import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { SECTION_ORDER } from "./lib/curriculum";
import HomePage from "./pages/HomePage";
import LessonPage from "./pages/LessonPage";
import NotFoundPage from "./pages/NotFoundPage";
import SectionPage from "./pages/SectionPage";
import SettingsPage from "./pages/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      ...SECTION_ORDER.flatMap((section) => [
        { path: section, element: <SectionPage section={section} /> },
        { path: `${section}/:slug`, element: <LessonPage section={section} /> },
      ]),
      { path: "settings", element: <SettingsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
