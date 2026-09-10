import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import TechnicalScoreChart from "../components/TechnicalScoreChart";
import SkillsChart from "../components/SkillsChart";
import InterviewHistoryTable from "../components/InterviewHistoryTable";

import { useTimer } from "../../hooks/customtimer";
import { UserProvider } from "../components/ContextProvider";
import { api } from "../apis/interceptors";

function Dashboard() {
  const timer = useTimer(10);

  const navigate = useNavigate();

  const { userDetails } = useContext(UserProvider);

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // Fetch Interview History
  // =========================
  useEffect(() => {
    async function fetchInterviewHistory() {
      try {
        const response = await api.get("/interview/history");

        console.log("Interview history:", response.data);

        setInterviews(response.data.data || []);
      } catch (err) {
        console.log(
          "Error while fetching interview history:",
          err
        );
      } finally {
        setLoading(false);
      }
    }

    fetchInterviewHistory();
  }, []);

  // =========================
  // Dashboard Statistics
  // =========================

  const totalInterviews = interviews.length;

  const averageTechnicalScore =
    totalInterviews > 0
      ? (
          interviews.reduce(
            (sum, interview) =>
              sum + interview.technicalScore,
            0
          ) / totalInterviews
        ).toFixed(1)
      : "0.0";

  const bestTechnicalScore =
    totalInterviews > 0
      ? Math.max(
          ...interviews.map(
            (interview) => interview.technicalScore
          )
        )
      : 0;

  const averageCommunicationScore =
    totalInterviews > 0
      ? (
          interviews.reduce(
            (sum, interview) =>
              sum + interview.communicationScore,
            0
          ) / totalInterviews
        ).toFixed(1)
      : "0.0";

  return (
    <div className="min-h-screen p-6 text-gray-900 dark:text-gray-100">

      {/* =========================
          Header
      ========================= */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Welcome Back {userDetails?.name}
          </h1>

          <p className="mt-2 text-lg italic text-gray-500 dark:text-gray-400">
            Ready for your next interview?
          </p>
        </div>

        <button
          onClick={() => navigate("/new-interview")}
          className="
            rounded-lg
            bg-blue-600
            px-5
            py-3
            font-semibold
            text-white
            transition
            hover:bg-blue-700
          "
        >
          + New Interview
        </button>
      </div>


      {/* =========================
          Statistics Cards
      ========================= */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total Interviews */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Interviews Attended
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {loading ? "..." : totalInterviews}
          </h2>
        </div>


        {/* Average Technical Score */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Avg Technical Score
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {loading ? "..." : `${averageTechnicalScore}/10`}
          </h2>
        </div>


        {/* Best Score */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Best Technical Score
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {loading ? "..." : `${bestTechnicalScore}/10`}
          </h2>
        </div>


        {/* Communication Score */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Avg Communication
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {loading ? "..." : `${averageCommunicationScore}/5`}
          </h2>
        </div>

      </div>


      {/* =========================
          Charts
      ========================= */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
            Technical Score Progress
          </h2>

          <TechnicalScoreChart interviews={interviews} />
        </div>


        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white   ">
            Skills Overview
          </h2>

          <SkillsChart interviews={interviews} />
        </div>

      </div>


      {/* =========================
          Interview History
      ========================= */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">

        <h2 className="mb-5 text-xl font-semibold text-gray-900 dark:text-white">
          Recent Interviews
        </h2>

        <InterviewHistoryTable interviews={interviews} />

      </div>

      {/* Existing timer */}
      {timer}

    </div>
  );
}

export default Dashboard;

