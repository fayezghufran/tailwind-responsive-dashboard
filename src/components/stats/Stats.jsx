import React from "react";
import Card from "./Card";
import ProjectOverview from "./ProjectOverview";
import { employeeData } from "../../contants";

const Stats = ({ darkMode }) => {
  return (
    <div className="flex flex-col md:flex-row gap-5">
      {/* Employee Cards */}
      <div className="flex flex-col gap-4 flex-1">
        <div className="flex flex-col gap-4 flex-1 h-full">
          {employeeData.map((data, index) => (
            <Card key={index} data={data} className="flex-1" />
          ))}
        </div>
      </div>

      {/* Project Overview */}
      <div className="flex-1">
        <ProjectOverview darkMode={darkMode} />
      </div>
    </div>
  );
};

export default Stats;
