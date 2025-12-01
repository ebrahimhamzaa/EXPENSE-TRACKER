import React from "react";
import { useData } from "../contexts/GlobalContext";

export default function IncomeExpense() {
  const {transactions} = useData();
  const amounts = transactions.map(transaction => transaction.amount )
  const income = amounts
  .filter(item => item > 0)
  .reduce((acc , item)=> acc + item , 0);

const expense = amounts.filter((item)=> item < 0).reduce((acc , curr)=> acc + curr , 0)




  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p className="money plus">
          +${income}
        </p>
      </div>
      <div>
        <h4>Expense</h4>
        <p  className="money minus">
          -${expense}
        </p>
      </div>
    </div>
  );
}
