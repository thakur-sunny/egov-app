import React, { useState } from "react";
import eng from "../assets/en.svg";
import { ChevronDown } from "lucide-react";
const options = [
  { label: "ENGLISH", icon: eng },
  { label: "INDIA", icon: "" },
  { label: "America", icon: "" },
  { label: "ukrain", icon: "" },
];
function Navbar() {
  const [selected, setSelected] = useState(options[0]);
  const [isOpen, setIsopen] = useState(false);
  return (
    <header>
      <section>
        <div className="bg-blue-50 py-2  ">
          <div className="max-w-7xl mx-auto px-6  md:px-0   flex gap-4    font-bold justify-end text-blue-500">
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
                  className={`space-y-3  ${isOpen ? " absolute right-0  rounded-2xl   py-4" : ""}   px-10 cursor-pointer`}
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
        <nav>
          <div>
            <img src="" alt="" />
          </div>
          <div></div>
        </nav>
      </section>
    </header>
  );
}

export default Navbar;
