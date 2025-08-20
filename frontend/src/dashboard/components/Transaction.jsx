import React from "react";
import { TableCell, TableRow } from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Ellipsis } from "lucide-react";

const Transaction = ({
  status,
  card,
  paymentMethod,
  price,
  date,
  productName,
}) => {
  let badgeBackgroundClass = "bg-[#DCFCE7]";
  let badgeTextColor = "text-[#14532D]";
  let badgeIconColor = "bg-[#22C55E]";

  if (status == "Pending") {
    badgeBackgroundClass = "bg-[#FEF9C3]";
    badgeTextColor = "text-[#713F12]";
    badgeIconColor = "bg-[#FACC15]";
  }

  if (status == "Cancelled") {
    badgeBackgroundClass = "bg-[#FEE2E2]";
    badgeTextColor = "text-[#7F1D1D]";
    badgeIconColor = "bg-[#EF4444]";
  }

  return (
    <TableRow>
      <TableCell className="font-medium">
        <Badge className={`px-4 py-1 rounded-2xl ${badgeBackgroundClass}`}>
          <span className={`h-2 w-2 rounded-full ${badgeIconColor}`}></span>{" "}
          <span className={`${badgeTextColor} text-md tracking-wide`}>{status}</span>
        </Badge>
      </TableCell>
      <TableCell>
        <div className="flex flex-col gap-1">
          <h4 className="text-lg font-[500] tracking-wide">{card}</h4>
          <p className="text-sm tracking-wide text-gray-color">
            {paymentMethod}
          </p>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-col gap-1">
          <h4 className="text-lg font-[500] tracking-wide">{price}</h4>
          <p className="text-sm tracking-wide text-gray-color">{date}</p>
        </div>
      </TableCell>
      <TableCell>
        <p className="text-sm tracking-wide text-gray-color">{productName}</p>
      </TableCell>
      <TableCell>
        <Ellipsis
          size={20}
          className="cursor-pointer text-gray-color text-right"
        />
      </TableCell>
    </TableRow>
  );
};

export default Transaction;
