import React from 'react'

const Login = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("I want to be submitted")
    }
    return (
        <div className='login-container'>
            <div className="form-box">
                <h1>Job Application Tracker</h1>
                <h3>Login</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email:</label>
                    <input type="email" required placeholder='ramu@gmail.com' id='email' />
                    <label htmlFor="password">Password:</label>
                    <input type="password" required placeholder='***********' id='password' />
                    <button className='submit'>Login</button>
                </form>
            </div>

        </div>
    )
}

export default Login