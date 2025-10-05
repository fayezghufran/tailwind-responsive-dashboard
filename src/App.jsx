import React, { useState } from "react";
import Header from "./components/header/Header";
import Sidebar from "./components/sidebar/Sidebar";
import Main from "./ui/Main";
import Content from "./ui/Content";
import Profile from "./components/profile/Profile";
import Stats from "./components/stats/Stats";
import Team from "./components/Team/Team";
import Event from "./components/event/Event";

const App = () => {
  let [darkMode, setDarkMode] = useState(false);
  let [isSidebarOpen, setIsSidebarOpen] = useState(false);

  let toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  let toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div
      className={`${
        darkMode && "dark"
      } font-quickSand min-h-screen bg-gray-50 dark:bg-gray-900`}
    >
      {/* Header */}
      <Header
        toggleDarkMode={toggleDarkMode}
        darkMode={darkMode}
        toggleSidebar={toggleSidebar}
      />

      {/* Sidebar */}
      <Sidebar isSidebarOpen={isSidebarOpen} />

      {/* Main Content */}
      <Main>
        <Content>
          <Stats darkMode={darkMode} />

          <div className="flex flex-col gap-6 lg:flex-row">
            <Team />
            <Event />
          </div>
        </Content>

        {/* Profile Section */}
        <Profile darkMode={darkMode} />
      </Main>
    </div>
  );
};

export default App;
