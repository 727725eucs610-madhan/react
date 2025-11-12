// import React, { useState } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import './App.css';

// function App() {
//   const [todo, setTodo] = useState(''); 

//   function addTodo(e) {
//     e.preventDefault();
//     if (todo.length < 5) {
//       toast.info('Todo length must be greater than 4 characters.');
//       return; 
//     }
//     let todos = JSON.parse(localStorage.getItem("todos")) || [];
//     todos.push(todo);
//     localStorage.setItem("todos", JSON.stringify(todos));
//     toast.success("Todo added successfully!");
//     setTodo(''); 
//   }
//   return (
//     <div>
//       <h1 className="title">ToDo List</h1>
//       <div className="box"></div>
//       <div>
//         <label>Enter todo:-</label>
//         <input
//           type="text"
//           placeholder="Enter Todo"
//           value={todo}
//           onChange={(e) => setTodo(e.target.value)}
//         />
//         <button onClick={addTodo}>Add Todo</button> 
//       </div>
//       <ToastContainer /> 
//     </div>
//   ) 
// }
// export default App;


// import React from 'react';

// function App() {
//   const items = [
//     { id: 1, name: 'Apple', category: 'Fruit' },
//     { id: 2, name: 'Banana', category: 'Fruit' },
//     { id: 3, name: 'Carrot', category: 'Vegetable' },
//     { id: 4, name: 'Milk', category: 'Dairy' },
//   ];

//   return (
//     <div>
//       <h2>My Shopping List</h2>
//       <ul>
//         {items.map((item) => (
//           <li key={item.id}>
//             {item.name} ({item.category})
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;


// import React, { Component } from 'react'
// export class App extends Component {
//   constructor() {
//     super();
//     this.state={count:0};
//   }
//   componentDidMount(){
//     this.timer=setInterval(()=>{
//       this.setState({count: this.state.count+1});
//     },1000);
//   }
//   componentDidUpdate(){
//     console.log("component update")
//   }
//   componentWillUnmount(){
//     console.log("component deleted")
//   }
//   inc=()=>{
//     this.setState({count:this.state.count+1})
//   }
//   render() {
//     return (
//       <div>
//         <h1>Count: {this.state.count}</h1>
//         <button onClick={this.inc}>Click me</button>
//       </div>
//     )
//   }
// }
// export default App


// import React, { Component } from 'react'
// import HelloWorld from './components/HelloWorld'

// export class App extends Component {
//   render() {
//     return (
//       <div>
//         <HelloWorld name="madhan"/>
//       </div>
//     )
//   }
// }
// export default App

// import React from 'react'
// import HelloWorld from './components/HelloWorld'

// function App() {
//   return (
//     <div>
//       <HelloWorld/>
//     </div>
//   )
// }
// export default App


// import React, { useState, createContext } from 'react';
// import Child from './Child.jsx';
// export const moneyContext = createContext();
// function App() {
//   const [name, setName] = useState('madhan');
//   const [money, setMoney] = useState(1000);
//   return (
//     <div>
//       <moneyContext.Provider value={{ money, setMoney, name}}>
//         <h1>App Component</h1>
//         <Child />
//       </moneyContext.Provider>
//     </div>
//   );
// }
// export default App;

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Product from "./pages/Product";
import Home from "./pages/Home";
import Pnf from "./pages/Pnf";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="*" element={<Pnf />} />
      </Routes>
    </Router>
  );
}
export default App