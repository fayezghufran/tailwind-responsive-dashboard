import React from "react";

const Item = ({ event }) => {
  return (
    <div className="flex gap-4 items-center p-2 rounded-lg hover:bg-violet-50 dark:hover:bg-gray-600 transition">
      <span className="flex items-center justify-center bg-violet-100 dark:bg-gray-800 text-violet-600 dark:text-yellow-300 font-bold rounded-lg w-16 h-16 text-center">
        {event.date}
      </span>
      <div>
        <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{event.title}</h1>
        <p className="text-gray-500 dark:text-gray-300 text-sm">{event.description}</p>
      </div>
    </div>
  );
};

export default Item;
