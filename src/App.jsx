import React from "react";
import Header from "./components/header/Header";
import "./app.css";
import Balance from "./components/balance/Balance";
import IncomeExpense from "./components/incomeExpinse/IncomeExpense";
import TransactionList from "./components/transList/TransactionList";
import AddTransaction from "./components/addtransactions/AddTransaction";
import { GlobalProvider } from "./components/contexts/GlobalContext";
export default function App() {
  return (
    <GlobalProvider>
  
    <div className="App">
      <Header />
      <div className="container">
        <Balance />
        <IncomeExpense />
        <TransactionList />
        <AddTransaction />

      </div>
     


  
    </div>
      </GlobalProvider>
  );
}
