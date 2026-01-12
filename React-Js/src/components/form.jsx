import React from "react";
import { User,LockKeyhole } from "lucide-react";
import "../Index.css";
const Form =()=>{
    return(
        <div>
            <form action="">
                <h1>Login Form</h1>

                <div className="input-group">
                    <label htmlFor=""><User /></label>
                    <input type="text" />
                    
                </div>
                <div className="input-group">
                    <label htmlFor=""><LockKeyhole /></label>
                    <input type="password" />
                </div>
                <p>Forgot password</p>
                <button>Login</button>


            </form>
        </div>
    )
}
export default Form;