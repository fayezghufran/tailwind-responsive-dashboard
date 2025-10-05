import React from "react";
import userLogo from "../../assets/user01.jpg";

const User = () => {
  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-700 rounded-xl shadow-sm">
      <img
        src={userLogo}
        alt="user"
        className="h-16 w-16 rounded-full ring-2 ring-violet-500 dark:ring-yellow-300"
      />
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Alice Johnson
        </h3>
        <p className="text-gray-500 dark:text-gray-300">Project Manager</p>
      </div>
    </div>
  );
};

export default User;
