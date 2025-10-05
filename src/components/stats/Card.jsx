import React from "react";

const Card = ({ data, className }) => {
  return (
    <div className={`bg-white dark:bg-gray-700 rounded-xl p-5 flex items-center gap-4 shadow-sm hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <span
        className={`${data.bgColor} text-2xl p-4 rounded-xl flex items-center justify-center dark:bg-gray-800`}
      >
        <data.icons />
      </span>
      <div>
        <h2 className="text-gray-800 dark:text-gray-100 text-xl">
          <span className="text-2xl font-bold">{data.count}</span>/350
        </h2>
        <p className="font-semibold text-gray-600 dark:text-gray-300">
          {data.title}
        </p>
      </div>
    </div>
  );
};

export default Card;
