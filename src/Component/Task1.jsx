import "./Task1.css"
import React, {useState} from 'react';

const Task1 = () => {
    const [darkmode, setdark]= useState(false);
    const click = ()=>{
        setdark(!darkmode);
    }

  return (
    <div className= {darkmode ? "dark" : "light"}>
        <button onClick={click}>Switch</button>
    </div>
  )
}

export default Task1