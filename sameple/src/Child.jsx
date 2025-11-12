import React, { useContext } from 'react';
import GC from './GC'
import { moneyContext } from './App.jsx';
function Child() {
  const { money, setMoney,} = useContext(moneyContext); 
  return (
    <div>
      <h1>Child of :{money}</h1> 
      <button onClick={() => setMoney(money + 1)}>add 1</button>
      </GC>
    </div>
  );
}
export default Child;
