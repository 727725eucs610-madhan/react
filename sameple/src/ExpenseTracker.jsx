import React, {createContext,useState} from 'react'
import ExpenseForm from "./ExpenseForm";
const ExpenseContext = createContext();
function ExpenseTracker() {
    const [expense, setExpenses] =useState([]);
      const [total,setTotal] = useState(0);
  return (
    <div>
     <ExpenseContext.Provider value={{expenses,setExpenses,total,setTotal}}>
        <h1>Expense Tracker</h1>
        <ExpenseForm/>
     </ExpenseContext.Provider>
    </div>
  )
}
export default ExpenseTracker
