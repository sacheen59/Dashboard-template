import Navitem from "./Navitem";
import {
  Plus,
  House,
  ChartNoAxesCombined,
  MessagesSquare,
  CircleDollarSign,
  UsersRound,
  Users,
  Folder,
  ListOrdered,
  ChartColumnIncreasing,
  Settings,
  LogOut,
} from "lucide-react";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  function logoutHandler() {
    if (logout) {
      logout();
      navigate("/login");
    } else {
      console.log("logout function doesnot found");
    }
  }

  const menuItemsTop = [
    {
      id: 1,
      icon: <House size={"26px"} strokeWidth={"1.5px"} />,
      label: "Dashboard",
      link: "/dashboard",
    },
    {
      id: 2,
      icon: <ChartNoAxesCombined size={"26px"} strokeWidth={"1.5px"} />,
      label: "Peformance",
      link: "/performance",
    },
    {
      id: 3,
      icon: <MessagesSquare size={"26px"} strokeWidth={"1.5px"} />,
      label: "Messages",
      link: "/messages",
    },
    {
      id: 5,
      icon: <UsersRound size={"26px"} strokeWidth={"1.5px"} />,
      label: "Members",
      link: "/members",
    },
    {
      id: 4,
      icon: <CircleDollarSign size={"26px"} strokeWidth={"1.5px"} />,
      label: "Transactions",
      link: "/transactions",
    },

    {
      id: 6,
      icon: <Users size={"26px"} strokeWidth={"1.5px"} />,
      label: "Customers",
      link: "/customers",
    },
    {
      id: 7,
      icon: <Folder size={"26px"} strokeWidth={"1.5px"} />,
      label: "Products",
      link: "/products",
    },
    {
      id: 8,
      icon: <ListOrdered size={"26px"} strokeWidth={"1.5px"} />,
      label: "Orders",
      link: "/orders",
    },
    {
      id: 9,
      icon: <ChartColumnIncreasing size={"26px"} strokeWidth={"1.5px"} />,
      label: "Reports",
      link: "/reports",
    },
  ];

  const menuItemsBottom = [
    {
      id: 10,
      icon: <Settings size={"26px"} strokeWidth={"1.5px"} />,
      label: "Settings",
      link: "/settings",
    },
  ];
  return (
    <div className="h-[calc(100vh-61px)] w-[350px] bg-sidebar-bg fixed top-[61px] left-0 p-8 border-r-1 border-border-color">
      <button className="py-[10px] px-[26px] border-none outline-none rounded-[0.4rem] text-white-color bg-primary-color text-base tracking-[0.5px] leading-[24px] flex gap-2 cursor-pointer hover:bg-primary-color-hover">
        <Plus size={"20px"} color="white" />
        <span>Connect New Account</span>
      </button>
      <div className="h-full flex flex-col justify-between py-8">
        <div>
          <ul className="p-0 m-0 list-none flex flex-col gap-8">
            {menuItemsTop.map((item) => (
              <Navitem
                key={item.id}
                icon={item.icon}
                label={item.label}
                link={item.link}
              />
            ))}
          </ul>
        </div>
        <div>
          <ul className="p-0 m-0 list-none flex flex-col gap-6">
            {menuItemsBottom.map((item) => (
              <Navitem
                key={item.id}
                icon={item.icon}
                label={item.label}
                link={item.link}
                handleLogout={item.onclick}
              />
            ))}
            <button
              className="flex items-center gap-4 cursor-pointer hover:text-primary-color"
              onClick={logoutHandler}
            >
              <LogOut size={"26px"} strokeWidth={"1.5px"} />
              <span className="text-base tracking-[0.6px] font-[400]">
                Logout
              </span>
            </button>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
