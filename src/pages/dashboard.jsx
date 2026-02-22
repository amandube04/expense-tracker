import { useState } from "react";
import useExpenseStore from "../store/manageExpense";
import CategoryChart from "./CategoryChart";
import { GiWallet } from "react-icons/gi";

const categoryColors = {
  Food: "bg-orange-500",
  Transport: "bg-violet-500",
  Entertainment: "bg-pink-500",
  Bills: "bg-sky-500",
  Others: "bg-gray-500",
};

function Dashboard() {
  const [filter, setFilter] = useState("all");
  const expense = useExpenseStore((store) => store.expenses);

  const filterRangeDate = (data, days) => {
    const todayDate = new Date();
    const start = new Date();
    start.setDate(todayDate.getDate() - days);
    return data.filter((item) => {
      const d = new Date(item.date);
      return d >= start && d <= todayDate;
    });
  };

  const fetchFilteredExpense = (expense, filter) => {
    if (filter === "week") return filterRangeDate(expense, 7);
    if (filter === "month") return filterRangeDate(expense, 30);
    return expense;
  };

  const filteredExpenses = fetchFilteredExpense(expense, filter);

  const totalSpend = filteredExpenses.reduce(
    (acc, amt) => acc + Number(amt.amount),
    0,
  );

  const categoryTotal = filteredExpenses.reduce((acc, amt) => {
    if (!acc[amt.category]) acc[amt.category] = 0;
    acc[amt.category] += Number(amt.amount);
    return acc;
  }, {});

  const chartData = Object.entries(categoryTotal).map(([category, amount]) => ({
    category,
    amount,
  }));

  const filterBtn = (value, label) => (
    <button
      onClick={() => setFilter(value)}
      className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
        filter === value
          ? "bg-blue-600 text-white shadow-md"
          : "bg-white dark:bg-[#1e1b13] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#322e23] hover:bg-slate-50 dark:hover:bg-[#28251b]"
      }`}
    >
      {label}
    </button>
  );

  if (expense.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 mt-32 text-slate-400 dark:text-slate-500">
        <GiWallet className="text-7xl" />
        <p className="text-xl font-semibold">No expenses yet</p>
        <p className="text-sm">Add your first expense to see the dashboard</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        {filterBtn("week", "This Week")}
        {filterBtn("month", "This Month")}
        {filterBtn("all", "All Time")}
      </div>

      <div className="bg-white dark:bg-[#14120b] rounded-2xl shadow-sm border border-slate-200 dark:border-[#322e23] p-8 text-center">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          Total Spent
        </p>
        <p className="text-4xl font-bold text-slate-800 dark:text-white mt-2">
          ${totalSpend.toFixed(2)}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(categoryTotal).map(([category, amount]) => (
          <div
            key={category}
            className="bg-white dark:bg-[#14120b] rounded-xl shadow-sm border border-slate-200 dark:border-[#322e23] p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`w-3 h-3 rounded-full ${categoryColors[category] || "bg-gray-400"}`}
              />
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {category}
              </p>
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">
              ${amount.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {chartData.length > 0 && (
        <div className="bg-white dark:bg-[#14120b] rounded-2xl shadow-sm border border-slate-200 dark:border-[#322e23] p-6">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
            Spending by Category
          </h2>
          <CategoryChart data={chartData} />
        </div>
      )}
    </div>
  );
}

export default Dashboard;
