import React from "react";
import {
  Pie,
  PieChart,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

function SkillsChart({ interviews }) {

  const skillCount = {};

  interviews.forEach((interview) => {

    if (!interview.weakAreas) {
      return;
    }

    interview.weakAreas.forEach((skill) => {

      if (!skill) {
        return;
      }

      skillCount[skill] =
        (skillCount[skill] || 0) + 1;

    });

  });


  const data = Object.entries(skillCount)
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);


  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-500">
        No weak-skill data available yet.
      </div>
    );
  }


  const COLORS = [
    "#2563eb",
    "#9333ea",
    "#f97316",
    "#16a34a",
    "#dc2626",
  ];


  return (
    <div className="dashboard-chart h-72 w-full">

      <ResponsiveContainer width="100%" height="100%">

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >

            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}

          </Pie>

          <Tooltip contentStyle={{
            backgroundColor: "var(--tooltip-bg)",
            border: "1px solid var(--tooltip-border)",
            color: "var(--tooltip-text)",
          }} />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default SkillsChart;

