import React from "react";
import { useData } from "../contexts/GlobalContext";

export default function Transaction({ transaction }) {
  const {deleteTransactions} = useData();
  return (
    <>
      <li className={`${transaction.amount > 0 ? "plus" : "minus"}`}>
        {transaction.text}
        <span>${transaction.amount}</span>
        <button onClick={()=> deleteTransactions(transaction.id)} className="delete-btn">x</button>
      </li>
    </>
  );
}
