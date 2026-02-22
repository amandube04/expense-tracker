import { create } from "zustand";
import { persist } from "zustand/middleware";

const useExpenseStore = create(
  persist(
    (set) => {
      return {
        expenses: [],
        darkMode: false,
        toggleDarkMode: () =>
          set((state) => ({ darkMode: !state.darkMode })),
        addExpense: (expense) =>
          set((state) => ({
            expenses: [
              ...state.expenses,
              {
                id: Date.now(),
                ...expense,
              },
            ],
          })),
        deleteExpense: (id) =>
          set((state) => ({
            expenses: state.expenses.filter((expense) => expense.id !== id),
          })),
        editExpense: (id, updatedData) =>
          set((state) => ({
            expenses: state.expenses.map((expense) =>
              expense.id === id ? { ...expense, ...updatedData } : expense,
            ),
          })),
      };
    },
    {
      name: "expense-storage",
    },
  ),
);

export default useExpenseStore;
