// // const App = () => {
// //   return (
// //     <>
// //       {/* <Children title="..."/> */}

// //       <Children>
// //         <h1>This element pass to parent</h1>
// //       </Children>
// //     </>
// //   );
// // };

// // export default App;
// // import { Ambulance, Minus,Plus, MousePointerClick } from "lucide-react";
// // import React, { useState } from "react";
// // import "./App.css";

// // const App = () => {
// //   // const state = useState(0);
// //   // const count = state[0];
// //   // const setCount = state[1];
// //   // console.log(count);
// //   // // console.log(setCount);
// //   // setCount(10);

// //   const [count,setCount]=useState(1)
// //   // console.log(count);
// //   // setCount(10);
// //   // console.log(count);

// //   // function headle(){
// //   //   setCount(10)
// //   // }

// //   // function headle(){
// //   //   // alert(count++)

// //   //  setCount(count+1);

// //   // }
// //   return (
// //     <div>
// //       {/* <button onClick={()=> setCount(count+1)}>Count<MousePointerClick/></button>
// //       <h1>Count:{count}</h1> */}

// //       <div className="box">
// //         <h1>Counter Number</h1>
// //         <h2>
// //           Count: <span>{count>=0 ? count :"Number less than zero"+count}</span>
// //         </h2>

// //         <div className="btn">
// //           <button onClick={()=>setCount(count-1)}><Minus/></button>
// //           <button onClick={()=>setCount(count+1)}><Plus/></button>
// //         </div>
// //       </div>
// //     </div>
// //   );

// // };
// import React, { useState } from "react";
// import Children from "./components/children";
// import Profile from "./components/profile";
// import { UserContext } from "./components/userContext";
// import App from "./components/App"

// const App = () => {
//   const [user, setUser] = useState("Dara");

//   return (
//     <div>
//       <UserContext.Provider value={{ user, setUser }}>
//         <Profile />
//       </UserContext.Provider>
//     </div>
//   );
// };

// export default App;
