import React,{useContext} from 'react'
import { moneyContext } from './App'
function GC() {
  const {name}=useContext(money)
  return (
    <div>
      <h1>Name: {name}</h1>
    </div>
  )
}

export default GC
