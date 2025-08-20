import React from "react";
import { Progress } from "@/components/ui/progress";

const ProgressBar = ({ name, value, percentage }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h5 className="text-base tracking-[0.5px] leading-6">{name}</h5>
        <p className="text-base tracking-[0.5px] leading-6">{value}</p>
      </div>
      <Progress value={percentage} />
    </div>
  );
};

export default ProgressBar;
