import React from "react";
import Title from "../../ui/Title";
import { shortcutLink } from "../../contants";
import { IoIosArrowForward } from "react-icons/io";

const Shortcuts = () => {
  return (
    <div className="flex flex-col gap-3 bg-white dark:bg-gray-700 p-4 rounded-xl shadow-sm">
      <Title>Shortcuts</Title>
      {shortcutLink.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center p-2 rounded-lg hover:bg-violet-50 dark:hover:bg-gray-600 cursor-pointer transition"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-violet-100 dark:bg-gray-800 text-violet-600 dark:text-yellow-300">
              <item.icon />
            </span>
            <h3 className="font-medium text-gray-800 dark:text-gray-100">
              {item.title}
            </h3>
          </div>
          <span className="flex items-center justify-center w-8 h-8 rounded-md bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 transition-transform duration-300 hover:translate-x-1">
            <IoIosArrowForward />
          </span>
        </div>
      ))}
    </div>
  );
};

export default Shortcuts;
