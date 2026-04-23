import React, { useState } from "react";
import eng from "../assets/en.svg";
import {
  ChevronDown,
  HamburgerIcon,
  HamIcon,
  LucideHamburger,
  MenuIcon,
  Search,
} from "lucide-react";
import logo from "../assets/eGov-Foundation.png";
import Sidebar from "../layouts/Sidebar.jsx";
const options = [
  { label: "ENGLISH", icon: eng },
  { label: "INDIA", icon: "" },
  { label: "America", icon: "" },
  { label: "ukrain", icon: "" },
];

const navItems = [
  { label: "About Us", icon: eng },
  { label: "Area of work", icon: "" },
  { label: "Products & Solutions", icon: "" },
  { label: "Our Platform", icon: "" },
  { label: "Echosystem", icon: "" },
  { label: "Resources", icon: "" },
];
function Navbar() {
  const [selected, setSelected] = useState(options[0]);
  const [isOpen, setIsopen] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  function handleSidebar() {
    setOpenSidebar(false);
  }

  return (
    <header>
      <section>
        <div className="bg-blue-50 py-2  ">
          <div className="max-w-7xl mx-auto   md:px-0  text-sm  flex gap-4    font-bold justify-end text-blue-500">
            <div className="relative space-x-6 ">
              <button>Events</button>
              <button>Contacts</button>
            </div>

            <div className={`relative`}>
              <div
                onClick={() => setIsopen(!isOpen)}
                className="flex gap-1 min-w-30 cursor-pointer"
              >
                <img className="max-w-6" src={selected.icon} alt="" />
                <span className="block ">{selected.label}</span>
                <ChevronDown
                  className="font-bold text-blue-400"
                  strokeWidth={3}
                />
              </div>
              {isOpen && (
                <div
                  className={`space-y-3  ${isOpen ? " absolute right-0  rounded-2xl   py-4 bg-white" : ""}   px-10 cursor-pointer`}
                >
                  {options.map((option, i) => (
                    <div
                      onClick={() => {
                        setSelected(option);
                        setIsopen(false);
                      }}
                      className="flex gap-1 "
                    >
                      <img className="max-w-6" src={option.icon} alt="" />
                      <span className="block font-bold text-blue-500">
                        {option.label}
                      </span>
                      <hr />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <nav className="max-w-7xl mx-auto ">
          <div className="flex justify-between p-4">
            <div>
              <img className="max-w-24" src={logo} alt="" />
            </div>
            <div className=" flex items-center gap-5">
              <ul className="hidden md:flex gap-5">
                {navItems.map((items, i) => (
                  <li
                    key={i}
                    className="flex font-semibold justify-center items-center gap-1"
                  >
                    <span className="block">{items.label} </span>
                    <ChevronDown
                      className="font-bold text-blue-400"
                      strokeWidth={2}
                    />{" "}
                  </li>
                ))}
              </ul>
              <div className="flex gap-5">
                <Search className="w-4" strokeWidth={3} />

                <button
                  className="md:hidden"
                  onClick={() => setOpenSidebar(true)}
                >
                  <MenuIcon className="w-5" strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </section>
      {openSidebar && (
        <Sidebar
          options={options}
          navItems={navItems}
          handleSidebar={handleSidebar}
        />
      )}
    </header>
  );
}

export default Navbar;
