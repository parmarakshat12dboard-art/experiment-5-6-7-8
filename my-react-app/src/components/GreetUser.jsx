function GreetUser(){
    const greet = (name) => {
        alert(`Hello, ${name}!`);
    };
    return (
        <div id="GreetUserContainer">
            <button id="GreetUserButton" onClick ={() => greet('UserRoshan')}>
                Greet Roshan
            </button>
            <button id="GreetUserButton2" onClick ={() => greet('Yubraj')}>
                Greet Yubraj
            </button>
        
        </div>
    );
}
export default GreetUser;import React from "react";