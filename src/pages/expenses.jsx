import { useNavigate } from "react-router-dom";
import useExpenseStore from "../store/manageExpense";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { GiWallet } from "react-icons/gi";
import { useEffect, useState } from "react";

function Expenses() {
  const navigate = useNavigate();
  const expense = useExpenseStore((store) => store.expenses);
  const deleteExpense = useExpenseStore((store) => store.deleteExpense);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("alltime");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryFilter, dateFilter]);

  const itemPerPage = 5;
  const indexOfLastItem = currentPage * itemPerPage;
  const indexOfFirstItem = indexOfLastItem - itemPerPage;

  const filterRangeDate = (data, days) => {
    const todayDate = new Date();
    const start = new Date();
    start.setDate(todayDate.getDate() - days);
    return data.filter((item) => {
      const d = new Date(item.date);
      return d >= start && d <= todayDate;
    });
  };

  const handleCategoryFilter = expense.filter((exp) => {
    if (categoryFilter === "all") return true;
    return exp.category === categoryFilter;
  });

  const handleDateFilter = (filteredCategory, dateRange) => {
    if (dateRange === "month") return filterRangeDate(filteredCategory, 30);
    if (dateRange === "week") return filterRangeDate(filteredCategory, 7);
    return filteredCategory;
  };

  const filteredDateExpense = handleDateFilter(handleCategoryFilter, dateFilter);
  const totalPage = Math.ceil(filteredDateExpense.length / itemPerPage);
  const currentItems = filteredDateExpense.slice(indexOfFirstItem, indexOfLastItem);

  const handleDelete = (id) => deleteExpense(id);
  const handleEdit = (id) => navigate(`/edit-expense/${id}`);

  if (!expense || expense.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 mt-32 text-slate-400 dark:text-[#6b6355]">
        <GiWallet className="text-7xl" />
        <p className="text-xl font-semibold">No expenses added yet</p>
        <p className="text-sm">Add your first expense to get started</p>
      </div>
    );
  }

  const columns = Object.keys(expense[0]).filter((col) => col !== "id");

  const selectClass =
    "px-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#322e23] bg-white dark:bg-[#1e1b13] text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition";

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      <div className="bg-white dark:bg-[#14120b] rounded-2xl shadow-sm border border-slate-200 dark:border-[#322e23] p-6">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
          Filter Expenses
        </h2>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Category:
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={selectClass}
            >
              <option value="all">All Categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Bills">Bills</option>
              <option value="Others">Others</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Date Range:
            </label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className={selectClass}
            >
              <option value="alltime">All Time</option>
              <option value="month">This Month</option>
              <option value="week">This Week</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#14120b] rounded-2xl shadow-sm border border-slate-200 dark:border-[#322e23] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-[#1e1b13] border-b border-slate-200 dark:border-[#322e23]">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-[#8a8070] uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-[#8a8070] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#322e23]">
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-16">
                  <div className="flex flex-col items-center justify-center gap-3 text-slate-400 dark:text-[#6b6355]">
                    <GiWallet className="text-5xl" />
                    <p className="font-medium">No matching expenses</p>
                  </div>
                </td>
              </tr>
            ) : (
              currentItems.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50 dark:hover:bg-[#1e1b13] transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={col}
                      className="px-6 py-4 text-slate-700 dark:text-slate-300"
                    >
                      {col === "amount" ? `$${Number(row[col]).toFixed(2)}` : row[col]}
                    </td>
                  ))}
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(row.id)}
                        className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition cursor-pointer"
                      >
                        <LuPencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(row.id)}
                        className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition cursor-pointer"
                      >
                        <LuTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-[#322e23]">
          <p className="text-sm text-slate-500 dark:text-[#8a8070]">
            Showing {currentItems.length} of {filteredDateExpense.length} expenses
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#1e1b13] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#28251b] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <FiChevronLeft size={18} />
            </button>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 px-2">
              {currentPage} / {totalPage || 1}
            </span>
            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage >= totalPage}
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#1e1b13] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#28251b] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expenses;
