import { useEffect, useState } from "react";
import useExpenseStore from "../store/manageExpense";
import { useNavigate, useParams } from "react-router-dom";

function AddExpenses() {
  const [addExpense, setAddExpense] = useState({
    amount: "",
    category: "",
    description: "",
    date: "",
  });
  const addToExpenses = useExpenseStore((state) => state.addExpense);
  const navigate = useNavigate();
  const { id } = useParams();
  const expense = useExpenseStore((state) => state.expenses);
  const expenseToEdit = expense.find((item) => item.id === Number(id));
  const editExpense = useExpenseStore((state) => state.editExpense);

  useEffect(() => {
    if (expenseToEdit) {
      setAddExpense(expenseToEdit);
    }
  }, [expenseToEdit]);

  const isEditMode = Boolean(id);

  const handleOnChange = (event) => {
    setAddExpense({ ...addExpense, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (id) {
      editExpense(Number(id), addExpense);
      navigate("/expenses");
    } else {
      addToExpenses(addExpense);
      setAddExpense({ amount: "", category: "", description: "", date: "" });
    }
  };

  const handleResetForm = () => {
    if (isEditMode) {
      navigate("/expenses");
    } else {
      setAddExpense({ amount: "", category: "", description: "", date: "" });
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-[#322e23] bg-white dark:bg-[#1e1b13] text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-[#6b6355] focus:outline-none focus:ring-2 focus:ring-blue-500 transition";

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-[#14120b] p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-[#322e23]">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          {isEditMode ? "Edit Expense" : "Add New Expense"}
        </h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
              Amount
            </label>
            <input
              type="number"
              name="amount"
              value={addExpense.amount}
              onChange={handleOnChange}
              className={inputClass}
              placeholder="Enter amount"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
              Category
            </label>
            <select
              name="category"
              value={addExpense.category}
              onChange={handleOnChange}
              className={inputClass}
            >
              <option value="" disabled>
                Select Category
              </option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Bills">Bills</option>
              <option value="Others">Others</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={addExpense.description}
              onChange={handleOnChange}
              className={inputClass}
              rows={3}
              placeholder="What was this expense for?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={addExpense.date}
              onChange={handleOnChange}
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition cursor-pointer"
          >
            {isEditMode ? "Update Expense" : "Add Expense"}
          </button>
          <button
            type="button"
            className="w-full py-3 rounded-lg bg-slate-200 dark:bg-[#1e1b13] text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-300 dark:hover:bg-[#28251b] border border-transparent dark:border-[#322e23] transition cursor-pointer"
            onClick={handleResetForm}
          >
            {isEditMode ? "Cancel" : "Clear"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddExpenses;
