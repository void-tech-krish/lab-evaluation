import React, { useState } from "react";

function Signin({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (
            storedUser &&
            storedUser.email === email &&
            storedUser.password === password
        ) {
            alert("Login Successful ");
            onLogin(storedUser);
        } else {
            alert("Invalid Credentials ");
        }
    };

    // Derived state: calculate if form is valid
    const isFormValid = email.trim() !== "" && password.trim() !== "";

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg w-96">
            <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 mb-4 border rounded"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 mb-4 border rounded"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className={`w-full p-2 rounded text-white ${isFormValid ? 'bg-green-600 hover:bg-green-700' : 'bg-green-300 cursor-not-allowed'}`}
                    disabled={!isFormValid}
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Signin;
