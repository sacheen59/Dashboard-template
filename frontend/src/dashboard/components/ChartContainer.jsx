import React, { useState } from "react";
import { ChartAreaLegend } from "./Chart";
import { FileDown } from "lucide-react";

const ChartContainer = () => {
  const [activeFilter, setActiveFilter] = useState("12 Months");
  const filters = ["12 Months", "6 Months", "30 Days", "7 Days"];
  return (
    <>
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-[500] leading-6 tracking-[0.5px]">
          Sales Report
        </h3>
        <div className="flex items-center gap-8">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`outline-none cursor-pointer text-[0.9rem] font-[500] tracking-[0.6px] py-[6px] px-[10px] hover:border-1 hover:border-border-color hover:rounded-md hover:text-black
                ${
                  activeFilter == filter
                    ? "border-1 border-border-color text-black rounded-md"
                    : "border-1 border-white rounded-md text-gray-color"
                }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <button className="flex items-center py-1.5 px-2.5 gap-1.5 border-border-color border-1 rounded-md cursor-pointer">
          <FileDown size={"20px"} />
          <span className="text-base tracking-[0.5px] leading-6 font-[500]">
            Export PDF
          </span>
        </button>
      </div>
      <div className="mt-4">
        <ChartAreaLegend />
      </div>
    </>
  );
};

export default ChartContainer;
