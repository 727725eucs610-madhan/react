//hello world
// import React from 'react'

// function HelloWorld() {
//   return (
//     <div>
//       <h1>Hello World!</h1>
//     </div>
//   )
// }

// export default HelloWorld


//propd

//

//onmouseover

// function HelloWorld(){
// let eventhandler=()=>{
//     console.log('hoverd')
//   }
//   let keyboard=()=>{
//     console.log('button pressed')
//   }
//    return (
//   <div onMouseOver={eventhandler} style={{background:'blue'}}>
//     <h1>hello</h1>
//     <input type="text" onKeyUp={keyboard}/>
//     </div>
//    )
// }
// export default HelloWorld


//hooks
// import React, {useState} from 'react'

// function HelloWorld() {
//   let[count,setCount]=useState(0)
//   let add=()=>{
//    setCount(count+1)
//   }
//   let sub=()=>{
//     setCount(count-1)
//   }
//   return (
//     <div>
//       <h1>Count value:{count}</h1>
//       <button onClick={add}>Increment</button>
//       <button onClick={sub}>Decrement</button>
//     </div>
//   );
// }
// export default HelloWorld

//form handling

// import React, {useState} from 'react'
// function HelloWorld() {
//   let [name,setname]=useState('')
//   let handlesubmit=(event)=>{
//     event.preventDefault()
//     console.log(name)
//   }
//   let handlechange=()=>{
//     setname(event.target.value)
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlfor="name">Name</label>
//       <input type="text" id="name" placeholder="enter the name" onChange={handlechange}></input>
//       <br/>
//       <label htmlfor="passworx">Password</label>
//       <input type="text" id="password" placeholder="enter the password" onChange={handlechange}></input>
//       <br/>
//       <button type='submit'>Submit</button>
//       </form>
//     </div>
//   )
// }
// export default HelloWorld

//error handling messages
// import React, { useState } from 'react';
// function HelloWorld() {
//   let [name, setName] = useState('');
//   let [password, setPassword] = useState(''); 
//   let [error, setError] = useState(''); 
//     let handleSubmit = (event) => {
//     event.preventDefault();  
//     if (name.trim() === '' || password.trim() === '') {
//       setError('Error: Please enter values in both fields.');
//     } else {
//       setError('');
//       console.log('Name:', name);
//       console.log('Password:', password);
//     }
//   };
//   let handleNameChange = (event) => {
//     setName(event.target.value);
//   };
//   let handlePasswordChange = (event) => {
//     setPassword(event.target.value);
//   };
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor="name">Name:</label>
//           <input 
//             type="text" id="name" placeholder="enter the name" onChange={handleNameChange} value={name} />
//         </div>
//         <br/>
//         <div>
//           <label htmlFor="password">Password:</label> 
//           <input 
//             type="password" id="password" placeholder="enter the password" onChange={handlePasswordChange} value={password} />
//         </div>
//         <br/>
//         <button type='submit'>Submit</button>
//       </form>
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//     </div>
//   );
// }
// export default HelloWorld;

// import React, { useState, useEffect } from 'react';

// function HelloWorld() {
//   const [count, setCount] = useState(0);
//   const [parityStatus, setParityStatus] = useState("Even");
//   useEffect(() => {

//     if (count % 2 === 0) {
//       setParityStatus("Even");
//     } else {
//       setParityStatus("Odd");
//     }
//   }, [count]);
//   const handleIncrement = () => {
//     setCount(count + 1);
//   };

//   return (
//     <div>
//       <h1>Counter App</h1>
//       <p>Current Count: {count}</p>
//       <p>The number is: <strong>{parityStatus}</strong></p>
//       <button onClick={handleIncrement}>
//         Increment Count
//       </button>
//     </div>
//   );
// }

// export default HelloWorld;


//form handling
// import React, { useState } from 'react';

// function HelloWorld() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const handleSubmit = (e) => {
//     e.preventDefault(); 
//     console.log("Form data:", { email, password });
//   };

//   return (
//     <div>
//       <h1>Forms</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="enter email"
//           onChange={(e) => setEmail(e.target.value)}
//           value={email} 
//         />
//         <br></br>
//         <input
//           type="password"
//           placeholder="Enter password"
//           onChange={(e) => setPassword(e.target.value)}
//           value={password} 
//         />
//         <br></br>
//         <input type="submit" value="Submit" />
//       </form>
//       <h1>Email is: {email}</h1>
//       <h1>Password is : {password}</h1>
//     </div>
//   );
// }

// export default HelloWorld;

// import React from 'react'
// function HelloWorld() {
//   const[count,setCount]=useState(0)
//   return (
//     <div>
     
//     </div>
//   )
// }
// export default HelloWorld

// import React, { Component } from 'react'
// export class HelloWorld extends Component {
//   render() {
//     return (
//       <div>
//         <h1> hello, {this.props.name}</h1>
//       </div>
//     )
//   }
// }
// export default HelloWorld



import React, { useState } from "react";
function Example() {
  const [name, setName] = useState("");
  function handleChange(event) {
    setName(event.target.value);
  }
  return (
    <div>
      <input type="text" onChange={handleChange} />
      <p>You typed: {name}</p>
    </div>
  );
}
export default Example;







