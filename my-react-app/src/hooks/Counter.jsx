import React, { useState } from "react"; 
const Counter = () => {

    const [counter, setCounter]= useState(0);

    const increase = () => {
        setCounter (counter + 1);
     
    }
    const decrease = () => {
        setCounter (counter - 1);}
       
    
    return (
        <div id="CounterContainer">
            <h2>Counter: {counter}</h2>
            <button id="IncreaseButton" onClick={increase}>Increase</button>
            <button id="DecreaseButton" onClick={decrease}>Decrease</button>
        </div>
    );
};

export default Counter;