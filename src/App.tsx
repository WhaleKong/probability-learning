import { Outlet } from "react-router-dom";
import TopNav from "./components/TopNav";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  useTheme();

  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
        © 2026 — Built for learning
      </footer>
    </div>
  );
}
