import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../Utils";
import { ToastContainer } from "react-toastify";

function Home(){

    const navigate = useNavigate();

    const [loggedInUser, setLoggedInUser] = useState('');
    useEffect(()=>{
        setLoggedInUser(localStorage.getItem("loggedInUser"));
    },[]);

    const handleLogout = (e)=>{
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");
        handleSuccess("User Loggedout");
        setTimeout(()=>{
            navigate('/login');
        },1000)
    }
    return(
        <div>
            <h1>{loggedInUser}</h1>
            <button onClick={handleLogout}>Logout</button>
            <ToastContainer/>
        </div>
        
    )
}
export default Home;