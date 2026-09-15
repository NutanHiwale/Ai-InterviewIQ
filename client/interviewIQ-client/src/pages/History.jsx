import { useEffect, useState } from "react";
import axios from "axios";

function History() {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedInterview, setSelectedInterview] = useState(null);

    useEffect(() => {
        async function fetchHistory() {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    "https://ai-interviewiq-server.onrender.com/interview/history",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log("Interview history:", response.data);

                setInterviews(response.data.data);
            } catch (err) {
                console.log(
                    "Error while fetching interview history:",
                    err
                );
            } finally {
                setLoading(false);
            }
        }

        fetchHistory();
    }, []);

    if (loading) {
        return <div>Loading interview history...</div>;
    }
    if (selectedInterview) {
        return (
            <div className="p-6">

                <button
                    className="mb-6 px-5 py-2 rounded-lg font-semibold"
                    style={{
                        background: "var(--primary-color)",
                        color: "white"
                    }}
                    onClick={() => setSelectedInterview(null)}
                >
                    ← Back to History
                </button>

                <h1 className="text-3xl font-bold mb-6">
                    Interview Details
                </h1>

                <div
                    className="p-6 rounded-xl"
                    style={{
                        background: "var(--card-bg)",
                        border: "1px solid var(--card-border)"
                    }}
                >
                    <h2 className="text-2xl font-semibold mb-2">
                        {selectedInterview.stack}
                    </h2>

                    <p>
                        Difficulty: {selectedInterview.difficultyLevel}
                    </p>

                    <p>
                        Technical Score:{" "}
                        {selectedInterview.technicalScore}/10
                    </p>

                    <p>
                        Communication Score:{" "}
                        {selectedInterview.communicationScore}/5
                    </p>

                    <h3 className="text-xl font-semibold mt-6 mb-2">
                        Strong Areas
                    </h3>

                    <ul>
                        {selectedInterview.strongAreas?.map((area, index) => (
                            <li key={index}>• {area}</li>
                        ))}
                    </ul>

                    <h3 className="text-xl font-semibold mt-6 mb-2">
                        Weak Areas
                    </h3>

                    <ul>
                        {selectedInterview.weakAreas?.map((area, index) => (
                            <li key={index}>• {area}</li>
                        ))}
                    </ul>

                    <h3 className="text-xl font-semibold mt-6 mb-2">
                        Feedback
                    </h3>

                    <p>{selectedInterview.feedback}</p>

                    <h3 className="text-xl font-semibold mt-6 mb-2">
                        7-Day Roadmap
                    </h3>

                    <div className="space-y-3">
                        {Object.entries(selectedInterview.roadMap || {}).map(
                            ([day, plan]) => (
                                <div key={day}>
                                    <strong>
                                        {day.replace("day", "Day ")}:
                                    </strong>{" "}
                                    {plan}
                                </div>
                            )
                        )}
                    </div>

                    <h3 className="text-xl font-semibold mt-8 mb-4">
                        Questions & Answers
                    </h3>

                    <div className="space-y-6">
                        {(() => {
                            const conversation = selectedInterview.conversation || [];
                            const qaPairs = [];

                            for (let i = 0; i < conversation.length; i++) {
                                if (conversation[i].role === "assistant") {
                                    qaPairs.push({
                                        question: conversation[i].content,
                                        answer:
                                            conversation[i + 1]?.role === "user"
                                                ? conversation[i + 1].content
                                                : "No answer provided"
                                    });
                                }
                            }

                            return qaPairs.map((item, index) => (
                                <div
                                    key={index}
                                    className="p-5 rounded-xl"
                                    style={{
                                        background: "var(--input-bg)",
                                        border: "1px solid var(--card-border)"
                                    }}
                                >
                                    <p className="font-semibold mb-2">
                                        AI Interviewer
                                    </p>

                                    <p
                                        className="mb-4"
                                        style={{
                                            color: "var(--text-secondary)"
                                        }}
                                    >
                                        {item.question}
                                    </p>

                                    <p className="font-semibold mb-2">
                                        Your Answer
                                    </p>

                                    <p style={{ color: "var(--text-secondary)" }}>
                                        {item.answer}
                                    </p>
                                </div>
                            ));
                        })()}
                    </div>


                </div>

            </div>
        );
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-2">
                Interview History
            </h1>

            <p className="mb-6">
                Total Interviews: {interviews.length}
            </p>


            {interviews.length === 0 ? (
                <div
                    className="p-8 rounded-xl text-center"
                    style={{
                        background: "var(--card-bg)",
                        border: "1px solid var(--card-border)"
                    }}
                >
                    <h2 className="text-xl font-semibold mb-2">
                        No Interviews Yet
                    </h2>

                    <p style={{ color: "var(--text-muted)" }}>
                        Complete your first interview to see your results here.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {interviews.map((interview) => (
                        <div
                            key={interview._id}
                            className="p-5 rounded-xl shadow-lg"
                            style={{
                                background: "var(--card-bg)",
                                border: "1px solid var(--card-border)"
                            }}
                        >

                            <div className="flex justify-between items-center mb-4">

                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {interview.stack}
                                    </h2>

                                    <p style={{ color: "var(--text-muted)" }}>
                                        Difficulty:{" "}
                                        {interview.difficultyLevel}
                                    </p>
                                </div>

                                <div>
                                    <p>
                                        Technical:{" "}
                                        <strong>
                                            {interview.technicalScore}/10
                                        </strong>
                                    </p>

                                    <p>
                                        Communication:{" "}
                                        <strong>
                                            {interview.communicationScore}/5
                                        </strong>
                                    </p>
                                </div>

                            </div>

                            <p style={{ color: "var(--text-muted)" }}>
                                Date:{" "}
                                {new Date(
                                    interview.endedAt
                                ).toLocaleDateString()}
                            </p>

                            <button
                                className="mt-4 w-full py-2 rounded-lg font-semibold"
                                style={{
                                    background: "var(--primary-color)",
                                    color: "white"
                                }}
                                onClick={() => setSelectedInterview(interview)}
                            >
                                View Details
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default History;
