import React from "react";
import User from "./User";
import Shortcuts from "./Shortcuts";
import Donutchart from "./Donutchart";

const Profile = () => {
  return (
    <div
      className="flex flex-col justify-between gap-5
      w-full lg:w-64 xl:w-80 p-4
      bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md"
    >
      <User />
      <Shortcuts />
      <Donutchart />
    </div>
  );
};

export default Profile;
