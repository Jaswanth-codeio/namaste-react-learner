/* 
  <div>
       <div>
           <h1> i am jaswanth</h1>
           <h2> i am a below candidate at studies</h2>
       </div>
       <div>
           <h1> i want to be a developer</h1>
           <h2> i will become a good software employee</h2>
       </div>
  </div>
*/
console.log("before replacing the code i was executing")
const element=React.createElement("div",{id:"parent"},
    [
        React.createElement("div",{id:"child1"},[React.createElement("h1",{id:"child11"},"i am jaswanth"),React.createElement("h2",{id:"child12"},"i am below at studies")]),

        React.createElement("div",{id:"child2"},[React.createElement("h1",{id:"child21"},"i want to be a developer"),React.createElement("h2",{id:"child22"},"i will become a good software employee")])
    ])
console.log("i am react code after replacing")
ReactDOM.render(element,document.getElementById("root"));

/*const heading=React.createElement("h1",{id:"heading"},"Hello world! from react Source File");
ReactDOM.render(heading,document.getElementById("root"));
*/