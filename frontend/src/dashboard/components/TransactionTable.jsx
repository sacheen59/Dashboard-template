import React from "react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import Transaction from "./Transaction";
import { transactionData } from "@/data";

const TransactionTable = () => {
  return (
    <Table className="mt-4">
      <TableBody>
        {transactionData.map((transaction) => (
          <Transaction
            status={transaction.status}
            card={transaction.card}
            paymentMethod={transaction.paymentMethod}
            price={transaction.price}
            date={transaction.date}
            productName={transaction.productName}
            key={transaction.id}
          />
        ))}
      </TableBody>
    </Table>
  );
};

export default TransactionTable;
