import React from "react";
import Chart from "react-apexcharts";

const Donutchart = ({ darkMode }) => {
  const options = {
    chart: { type: "donut", height: 300 },
    labels: ["Desktop", "Tablet", "Mobile"],
    colors: ["#8B5CF6", "#3B82F6", "#F59E0B"], // soft violet, blue, amber
    legend: {
      position: "bottom",
      labels: { colors: darkMode ? "#ddd" : "#111" },
    },
    dataLabels: { style: { colors: ["#111"] } },
    responsive: [
      { breakpoint: 480, options: { chart: { width: 200 }, legend: { position: "bottom" } } },
    ],
  };

  const series = [44, 55, 41];

  return (
    <div className="flex justify-center items-center p-4 bg-white dark:bg-gray-700 rounded-xl shadow-sm">
      <Chart options={options} series={series} type="donut" height={300} />
    </div>
  );
};

export default Donutchart;
