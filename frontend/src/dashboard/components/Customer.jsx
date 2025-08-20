import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const Customer = ({ image, name, email, susbscriptionPrice, city }) => {
  return (
    <div className="flex items-start justify-between my-4">
      <div className="flex items-start gap-2">
        <Avatar className="h-12 w-12">
          <AvatarImage src={image} />
          <AvatarFallback>{name}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <h5 className="text-base font-[500]">{name}</h5>
          <p className="text-[12px] tracking-wide leading-6 font-[500] text-gray-color">
            {email}
          </p>
        </div>
      </div>
      <div className="flex flex-col">
        <h5 className="text-base font-[500]">${susbscriptionPrice}</h5>
        <p className="text-[12px] tracking-wide leading-6 font-[500] text-gray-color">
          {city}
        </p>
      </div>
    </div>
  );
};

export default Customer;
