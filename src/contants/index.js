import {
  MdDashboard,
  MdEvent,
  MdOutlineMail,
  MdShoppingCart,
} from "react-icons/md";
import { AiOutlineTeam, AiOutlineLogin, AiOutlineLogout } from "react-icons/ai";
import { BiTask, BiCog, BiTrendingUp } from "react-icons/bi";
import {
  AiOutlineDashboard,
  AiOutlineUser,
  AiOutlineProject,
} from "react-icons/ai";
import { BiMessageSquareDetail, BiBell } from "react-icons/bi";
import { FiSettings, FiLogOut, FiLogIn } from "react-icons/fi";

import user01 from "../assets/user01.jpg";
import user02 from "../assets/user01.jpg";
import user03 from "../assets/user01.jpg";

export const links = [
  {
    href: "#",
    icon: AiOutlineDashboard,
    text: "Dashboard",
  },
  {
    href: "#",
    icon: AiOutlineProject,
    text: "Projects",
    badge: {
      text: "Pro",
      color: "bg-violet-100 text-violet-700",
      darkColor: "dark:bg-violet-700 dark:text-violet-200",
    },
  },
  {
    href: "#",
    icon: BiMessageSquareDetail,
    text: "Messages",
    badge: {
      text: "5",
      color: "bg-blue-100 text-blue-700",
      darkColor: "dark:bg-blue-700 dark:text-blue-200",
    },
  },
  {
    href: "#",
    icon: AiOutlineUser,
    text: "Users",
  },
  {
    href: "#",
    icon: BiBell,
    text: "Notifications",
    badge: {
      text: "12",
      color: "bg-red-100 text-red-700",
      darkColor: "dark:bg-red-700 dark:text-red-200",
    },
  },
  {
    href: "#",
    icon: FiSettings,
    text: "Settings",
  },
  {
    href: "#",
    icon: FiLogIn,
    text: "Sign In",
  },
  {
    href: "#",
    icon: FiLogOut,
    text: "Sign Out",
  },
];

export const employeeData = [
  {
    title: "Active Staff",
    icons: BiTask,
    count: 350,
    bgColor: "bg-green-100",
  },
  {
    title: "Remote Workers",
    icons: BiTask,
    count: 42,
    bgColor: "bg-purple-100",
  },
  {
    title: "Pending Tasks",
    icons: BiTask,
    count: 18,
    bgColor: "bg-pink-100",
  },
];

export const shortcutLink = [
  {
    title: "Reports",
    icon: BiTrendingUp,
  },
  {
    title: "Tasks",
    icon: BiTask,
  },
  {
    title: "Analytics",
    icon: MdDashboard,
  },
  {
    title: "Settings",
    icon: BiCog,
  },
];

export const users = [
  {
    name: "Alice Johnson",
    country: "USA",
    role: "Project Manager",
    image: user01,
    bgColor: "bg-green-100",
  },
  {
    name: "Robert Fox",
    country: "UK",
    role: "Senior Developer",
    image: user02,
    bgColor: "bg-purple-100",
  },
  {
    name: "Emma Watson",
    country: "Canada",
    role: "UI/UX Designer",
    image: user03,
    bgColor: "bg-pink-100",
  },
  {
    name: "Michael Scott",
    country: "USA",
    role: "Team Lead",
    image: user01,
    bgColor: "bg-yellow-100",
  },
];

export const events = [
  {
    date: "12 Sep",
    title: "Product Launch",
    description: "Introducing our latest SaaS platform for businesses.",
  },
  {
    date: "18 Sep",
    title: "Team Meeting",
    description: "Quarterly sync with the entire engineering team.",
  },
  {
    date: "25 Sep",
    title: "Hackathon",
    description: "48-hour coding challenge with exciting prizes.",
  },
];
