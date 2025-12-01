import React from "react";
import { useData } from "../contexts/GlobalContext";
import Transaction from "./Transaction";

export default function TransactionList() {
  const { transactions } = useData();

  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {transactions.map((transaction) => (
          <Transaction key={transaction.id} transaction={transaction} />
        ))}
      </ul>
    </>
  );
}
