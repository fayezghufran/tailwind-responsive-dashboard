import React from "react";
import { FiFolder, FiArrowUpRight } from "react-icons/fi";
import Title from "../../ui/Title";
import BarChart from "./BarChart";

const ProjectOverview = ({ darkMode }) => {
  return (
    <div className="bg-white dark:bg-gray-700 dark:text-gray-300 p-5 rounded-xl shadow-sm flex-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Title>Project Overview</Title>
        <FiFolder className="w-8 h-8 p-2 rounded-full bg-violet-100 text-violet-600 dark:bg-gray-600 dark:text-yellow-300 transition-colors" />
      </div>

      {/* Stats */}
      <div className="mb-4 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">12 Active Projects</h2>
          <span className="text-sm text-gray-500 dark:text-gray-300">+3 this month</span>
        </div>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">5 Pending Reviews</h2>
          <span className="text-sm text-gray-500 dark:text-gray-300">-1 since last week</span>
        </div>
      </div>

      {/* Chart */}
      <BarChart darkMode={darkMode} />
    </div>
  );
};

export default ProjectOverview;
