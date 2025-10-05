import React from "react";
import Chart from "react-apexcharts";

const BarChart = ({ darkMode }) => {
const chartConfig = {
  series: [
    {
      name: "Tasks Completed",
      data: [12, 15, 10, 20, 18, 22, 17, 14, 19], // sample data for projects
    },
  ],
  options: {
    chart: { type: "bar", height: 240, toolbar: { show: false } },
    dataLabels: { enabled: false },
    colors: ["#8B5CF6"], 
    plotOptions: { bar: { columnWidth: "40%", borderRadius: 6 } },
    xaxis: {
      categories: ["Proj A","Proj B","Proj C","Proj D","Proj E","Proj F","Proj G","Proj H","Proj I"],
      labels: { style: { colors: darkMode ? "#ddd" : "#616161", fontSize: "12px" } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: { style: { colors: darkMode ? "#ddd" : "#616161", fontSize: "12px" } },
    },
    grid: { show: true, borderColor: darkMode ? "#444" : "#e0e0e0", strokeDashArray: 5, padding: { top: 5, right: 20 } },
    fill: { opacity: 0.85 },
    tooltip: { theme: darkMode ? "dark" : "light" },
  },
};

  return (
    <div className="px-2">
      <Chart
        options={chartConfig.options}
        series={chartConfig.series}
        type="bar"
        height={240}
      />
    </div>
  );
};

export default BarChart;
