import React from "react";
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

function TechnicalScoreChart({ interviews }) {

    const data = [...interviews]
        .reverse()
        .map((interview, index) => ({
            interview: `Interview ${index + 1}`,
            technicalScore: interview.technicalScore,
            date: interview.endedAt
                ? new Date(interview.endedAt).toLocaleDateString()
                : "",
        }));


    // No interview data
    if (data.length === 0) {
        return (
            <div className="flex h-64 items-center justify-center text-gray-500">
                No interview data available yet.
            </div>
        );
    }


    return (
        <div className="dashboard-chart h-72 w-full">

            <ResponsiveContainer width="100%" height="100%">

                <LineChart
                    data={data}
                    margin={{
                        top: 10,
                        right: 20,
                        left: 0,
                        bottom: 10,
                    }}
                >

                    <CartesianGrid strokeDasharray="3 3" className="dark:opacity-30" />

                    <XAxis dataKey="date" tick={{ fill: "currentColor" }} />

                    <YAxis
                        domain={[0, 10]}
                        ticks={[0, 2, 4, 6, 8, 10]}
                        tick={{ fill: "currentColor" }}
                    />

                    <Tooltip contentStyle={{
                        backgroundColor: "var(--tooltip-bg)",
                        border: "1px solid var(--tooltip-border)",
                        color: "var(--tooltip-text)",
                    }} />

                    <Legend />

                    <Line
                        type="monotone"
                        dataKey="technicalScore"
                        name="Technical Score"
                        stroke="#2563eb"
                        strokeWidth={3}
                        activeDot={{ r: 6 }}
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>
    );
}

export default TechnicalScoreChart;

