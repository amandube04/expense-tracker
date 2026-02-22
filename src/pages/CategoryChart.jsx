import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LabelList,
  ResponsiveContainer,
} from "recharts";
import useExpenseStore from "../store/manageExpense";

const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f97316", "#14b8a6", "#6b7280"];

function CategoryChart({ data }) {
  const darkMode = useExpenseStore((state) => state.darkMode);

  const coloredData = data.map((item, i) => ({
    ...item,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={Math.max(200, data.length * 60)}>
      <BarChart
        data={coloredData}
        layout="vertical"
        margin={{ top: 10, right: 80, left: 60, bottom: 10 }}
      >
        <XAxis type="number" domain={[0, "auto"]} hide />
        <YAxis
          dataKey="category"
          type="category"
          tick={{ fill: darkMode ? "#8a8070" : "#475569", fontSize: 13 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: darkMode ? "#1e1b13" : "#fff",
            border: `1px solid ${darkMode ? "#322e23" : "#e2e8f0"}`,
            borderRadius: "8px",
            color: darkMode ? "#e2e8f0" : "#1e293b",
          }}
          cursor={{ fill: darkMode ? "rgba(255,220,180,0.05)" : "rgba(0,0,0,0.05)" }}
          formatter={(value) => [`$${value}`, "Amount"]}
        />
        <Bar dataKey="amount" barSize={28} radius={[0, 8, 8, 0]}>
          <LabelList
            dataKey="amount"
            position="right"
            formatter={(value) => `$${value}`}
            style={{
              fill: darkMode ? "#8a8070" : "#475569",
              fontSize: 13,
              fontWeight: 500,
            }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default CategoryChart;
