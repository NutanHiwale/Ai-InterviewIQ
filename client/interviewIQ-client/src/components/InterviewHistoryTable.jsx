import React from "react";
import { useNavigate } from "react-router-dom";

function InterviewHistoryTable({ interviews }) {
    const navigate = useNavigate();

    const recentInterviews = interviews.slice(0, 7);

    return (
        <div className="w-full">

            <h2 className="text-xl font-semibold mb-4">
                Recent Interviews
            </h2>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse">

                    <thead className="text-gray-700 dark:text-gray-300">
                        <tr className="border-b">
                            <th className="text-left p-3">Stack</th>
                            <th className="text-left p-3">Difficulty</th>
                            <th className="text-left p-3">
                                Technical Score
                            </th>
                            <th className="text-left p-3">
                                Communication Score
                            </th>
                            <th className="text-left p-3">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentInterviews.length > 0 ? (
                            recentInterviews.map((interview) => (
                                <tr
                                    key={interview._id}
                                    className="border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200"
                                >
                                    <td className="p-3">
                                        {interview.stack}
                                    </td>

                                    <td className="p-3">
                                        {interview.difficultyLevel}
                                    </td>

                                    <td className="p-3">
                                        {interview.technicalScore}/10
                                    </td>

                                    <td className="p-3">
                                        {interview.communicationScore}/5
                                    </td>

                                    <td className="p-3">
                                        {new Date(
                                            interview.endedAt
                                        ).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center p-6 text-gray-500 dark:text-gray-400"
                                >
                                    No interviews found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>

            {interviews.length > 7 && (
                <div className="flex justify-center mt-5">
                    <button
                        onClick={() => navigate("/history")}
                        className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline"
                    >
                        Show More
                    </button>
                </div>
            )}

        </div>
    );
}

export default InterviewHistoryTable;


