import React from 'react';
import { useState, useEffect } from 'react'

function App() {
 const [color, setColor] = useState("blue");

  useEffect(()=>{
    const greencolor = setTimeout(()=>{
      setColor("green")
    },3000);
    
    const redColor = setTimeout(()=>{
      setColor("red")
    },6000);
    
    return()=>{
      clearTimeout(greencolor);
       clearTimeout(redColor);
    };
    
    
  },[]);  

  return (
   <div>
     <h2>Button that changes bacground color</h2>
     <button style={{color:"white", backgroundColor: color}}>Color Changing Button</button>
     
   </div>
  )
}

export default App
