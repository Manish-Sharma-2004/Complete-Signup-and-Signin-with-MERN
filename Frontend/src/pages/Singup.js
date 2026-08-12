import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer} from 'react-toastify';
import { handleError } from "../Utils";
import { handleSuccess } from "../Utils";

function Singup(){
    const [singupInfo, setSingupInfo] = useState({
        name:'',
        email:'',
        password:''
    })

    const navigate = useNavigate()
    const handleChange = (e)=>{
        const {name, value} = e.target;
        console.log(name, value);
        const copySingupInfo = {...singupInfo};
        copySingupInfo[name] = value;
        setSingupInfo(copySingupInfo);
    }
    console.log('singupInfo ->', singupInfo);
    const handleSingup = async (e)=> {
        e.preventDefault();
        const {name, email, password} = singupInfo;
        if(!name || !email || !password){
            return handleError("name, email, password are required");
        }

        try{
            const url = 'http://localhost:8080/auth/singup';
            const response = await fetch(url, {
                method: 'POST',
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(singupInfo)
            })
            const result = await response.json();
            const {success , message , error} = result;
            console.log(result);
            if(success){
                handleSuccess(message);
                setTimeout(()=>{
                    navigate("/login");
                },1000)
            }
            else if(error){
                const details = error?.details[0].message;
                handleError(details)
            }
            else if(!success){
                handleError(message)
            }
            
        }catch(err){
            handleError(err)
        }
    }
    return(
        <div className="container">
            <h1>Singup</h1>

            <form onSubmit={handleSingup}>
                <div>
                    <lable htmlFor='name'>Name</lable>
                    <input
                        onChange={handleChange}
                        type="text"
                        name="name"
                        autoFocus
                        placeholder="Enter your name..."
                        value={singupInfo.name}
                    />
                </div>

                <div>
                    <lable htmlFor='name'>Email</lable>
                    <input
                        onChange={handleChange}
                        type="text"
                        name="email"
                        autoFocus
                        placeholder="Enter your email..."
                        value={singupInfo.email}
                    />
                </div>

                <div>
                    <lable htmlFor='name'>Password</lable>
                    <input
                        onChange={handleChange}
                        type="password"
                        name="password"
                        autoFocus
                        placeholder="Enter your password..."
                        value={singupInfo.password}
                    />
                </div>
                <button type="submit">Singup</button>
                <span>Already have an account ?
                    <Link to="/login">Login</Link>

                </span>
            </form>
            <ToastContainer/>
        </div>
    )
}
export default Singup;