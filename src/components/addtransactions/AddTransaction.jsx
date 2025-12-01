import React , {useState} from "react";
import { useData } from "../contexts/GlobalContext";

export default function AddTransaction() {
  const {addTransactions} = useData();

    const [text , setText] = useState("")
    const [amount , setAmount] = useState(0)

    function onSubmit(e) {
      e.preventDefault();
      const newTransaction = {
        id: Date.now(),
        text,
        amount
      }
      addTransactions(newTransaction)
  
    }
  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={onSubmit} >
        <div className="form-control">
          <label htmlFor="text">Text</label>
          <input type="text" id="text" value={text} onChange={(e)=> setText(e.target.value)}  placeholder="Enter text..." />
        </div>
        <div className="form-control">
          <label htmlFor="amount">Amount </label>
          <input type="number" id="amount" value={amount} onChange={(e)=> setAmount(e.target.value)} placeholder="Enter amount..." />
        </div>

         <button className="btn">Add transaction</button>
      </form>
    </>
  );
}
