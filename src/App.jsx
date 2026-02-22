import { NavLink, Route, Routes } from "react-router-dom";
import { FiSun, FiMoon } from "react-icons/fi";
import Dashboard from "./pages/dashboard";
import AddExpenses from "./pages/addExpenses";
import Expenses from "./pages/expenses";
import useExpenseStore from "./store/manageExpense";
import { useEffect } from "react";

function App() {
  const darkMode = useExpenseStore((state) => state.darkMode);
  const toggleDarkMode = useExpenseStore((state) => state.toggleDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#28251b]"
    }`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#14120b] transition-colors">
      <nav className="sticky top-0 z-10 bg-white dark:bg-[#14120b] border-b border-slate-200 dark:border-[#322e23] shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">
            Expense Tracker
          </h1>
          <div className="flex items-center gap-2">
            <NavLink to="/" className={linkClass} end>
              Dashboard
            </NavLink>
            <NavLink to="/addExpense" className={linkClass}>
              Add Expense
            </NavLink>
            <NavLink to="/expenses" className={linkClass}>
              Expenses
            </NavLink>
            <button
              onClick={toggleDarkMode}
              className="ml-4 p-2 rounded-lg bg-slate-100 dark:bg-[#1e1b13] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#28251b] transition-colors cursor-pointer"
            >
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/addExpense" element={<AddExpenses />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/edit-expense/:id" element={<AddExpenses />} />
      </Routes>
    </div>
  );
}

export default App;
