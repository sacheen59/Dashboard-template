import { MoveDown, MoveUp } from "lucide-react";

const StatsCard = ({ name, total, percentage }) => {
  let description = (
    <p className="flex items-center gap-[3px] text-success-color">
      <span className="text-base">+{percentage}% </span>
      <MoveUp size={"15px"} />
    </p>
  );

  if (percentage < 0) {
    description = (
      <p className="flex items-center gap-[3px] text-error-color">
        <span className="text-base">{percentage}% </span>
        <MoveDown size={"15px"} />
      </p>
    );
  }
  return (
    <div className="border-1 border-border-color py-[1.1rem] px-[1.5rem] w-[350px] rounded-[0.5rem]">
      <h5 className="text-base leading-6 uppercase tracking-[1.5px] font-[400] text-dark-gray">
        {name}
      </h5>
      <div className="mt-4 flex items-center justify-between">
        <h3 className="text-[2rem] leading-[40px] font-[500] tracking-[0.5px] text-text-color">
          {total}
        </h3>
        {description}
      </div>
    </div>
  );
};

export default StatsCard;
