import React, { useState } from 'react';

function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!email || !password){
            setError("Please fill all the fields");
            return;
        }

        if(email=== "swatighune0303@gmail.com" && password ==="0707"){
            alert("Login SuccessFul!!");
            setError("");
        }else {
            setError("Invalid credentials");
        }

    };

    return(
        <div className="input-group">
            <h2>Login</h2>

            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
               <div className="input-group">
                    <label>Email:</label>
                    <input
                        type='email'
                        placeholder='Enter your email...'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div> 
                <div className='input-group'>
                    <label>Password: </label>
                    <input
                    type='password'
                    placeholder="Enter your password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;