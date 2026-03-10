import React, { useState } from "react";
import Signup from "./components/Signup";
import Signin from "./components/Signin";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      {isLogin ? (
        <Signin onLogin={() => alert("Welcome!")} />
      ) : (
        <Signup onRegister={() => setIsLogin(true)} />
      )}

      <button
        className="absolute bottom-10 text-blue-600"
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? "Create Account" : "Already have account?"}
      </button>
    </div>
  );
}

export default App;
