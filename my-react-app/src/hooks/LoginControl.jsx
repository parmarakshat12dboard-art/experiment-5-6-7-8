import React from "react";

function LoginControl() {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);

    const handleLogin = () => setIsLoggedIn(true);
    const handleLogout = () => setIsLoggedIn(false);

    return (   
        <div id="LoginControl">
            {isLoggedIn ? (
                <div>
                    <h2>Welcome User!</h2>
                    <button id="LogoutButton" onClick={handleLogout}>Logout</button>
                </div>
            ) : (
                <div>
                    <h2>Please log in.</h2>
                    <button id="LoginButton" onClick={handleLogin}>Login</button>
                </div>
            )}
        </div>
    );
}

export default LoginControl;
