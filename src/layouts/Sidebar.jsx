import React, { useState } from "react";
import eng from "../assets/en.svg";
import logo from "../assets/eGov-Foundation.png";
import {
  ChevronDown,
  HamburgerIcon,
  HamIcon,
  LucideHamburger,
  MenuIcon,
  Search,
  X,
} from "lucide-react";

function Sidebar({ options, navItems, handleSidebar }) {
  const [selected, setSelected] = useState(options[0]);
  const [isOpen, setIsopen] = useState(false);

  console.log(navItems);
  return (
    <section className="bg-gray-100  fixed top-0 left-0 w-full h-screen z-10">
      <div className="flex justify-end p-2">
        <div className={`relative`}>
          <div
            onClick={() => setIsopen(!isOpen)}
            className="flex gap-1 min-w-30 cursor-pointer"
          >
            <img className="max-w-6" src={selected.icon} alt="" />
            <span className="block text-sm font-bold text-blue-400 mt-[1px]">
              {selected.label}
            </span>
            <ChevronDown className="font-bold text-blue-400" strokeWidth={3} />
          </div>
          {isOpen && (
            <div
              className={`space-y-3  ${isOpen ? " absolute right-0 bg-white  rounded-2xl   py-4" : ""}   px-10 cursor-pointer`}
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
      <div className="flex justify-between items-center px-4">
        <div className="">
          <img className="max-w-24" src={logo} alt="" />
        </div>
        <button onClick={() => handleSidebar()} className="">
          <X className="w-5" strokeWidth={4} />
        </button>
      </div>
      <div className="py-10 px-5">
        <ul className="flex flex-col gap-7 md:hidden justify-between ">
          {navItems.map((items, i) => (
            <li
              key={i}
              className="flex font-semibold  items-center justify-between"
            >
              <span className="block">{items.label} </span>
              <ChevronDown
                className="font-bold text-blue-400"
                strokeWidth={2}
              />{" "}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Sidebar;
