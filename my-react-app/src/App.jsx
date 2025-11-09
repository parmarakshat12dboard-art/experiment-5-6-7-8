import React from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClickButton from "./components/ClickButton";
import GreetUser from "./components/GreetUser";
import Counter from "./hooks/Counter";
import LoginControl from "./hooks/LoginControl";
import Timer from "./hooks/Timer"; // ✅ PascalCase

function App() {
  const appTitle = "My First React Application";
  const year = new Date().getFullYear();

  return (
    <div id="container">
      <Header title={appTitle} />

      <main>
        <h1>{appTitle}</h1>
        <p>Welcome to my first React application!</p>

        <ClickButton />
        <GreetUser />
        <Counter />
        <LoginControl />

        <section>
          <h2>My Timer App</h2>
          <Timer />
        </section>
      </main>

      <Footer copyright={`© ${year} My First React App`} />
    </div>
  );
}

export default App;
