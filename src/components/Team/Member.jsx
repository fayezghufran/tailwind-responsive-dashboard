import React from "react";

const Member = ({ user }) => {
  return (
    <div className="flex justify-between items-center p-2 rounded-lg hover:bg-violet-50 dark:hover:bg-gray-600 transition">
      <div className="flex items-center gap-3">
        <img
          src={user.image}
          alt={user.name}
          className="w-12 h-12 rounded-full ring-2 ring-violet-400 dark:ring-yellow-300"
        />
        <div>
          <h2 className="font-semibold text-gray-800 dark:text-gray-100">{user.name}</h2>
          <span className="text-sm text-gray-500 dark:text-gray-300">{user.country}</span>
        </div>
      </div>
      <span
        className={`${user.bgColor} md:text-center px-3 py-1 rounded-full text-xs font-semibold text-gray-700 dark:bg-gray-500 dark:text-gray-300`}
      >
        {user.role}
      </span>
    </div>
  );
};

export default Member;
