import React, { useEffect, useState } from "react";
import '../styles/login.css'
import { NavLink, useNavigate } from "react-router";
import background2 from '../assets/background2.png'
export default function Login(){
    useEffect(() => {
    document.body.style.backgroundImage = `url(${background2})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
  }, []);
  const navigate = useNavigate();
  const [user, setuser] = useState({username : "", password : ""})

  function handleSubmit(e : React.FormEvent){
    e.preventDefault();
    
    if(!user.username || !user.password){
        return console.log("Theres no username or password")
    }

    console.log(user)
    navigate('/')



  }
    return(
        <>
        <div className="background">
        <div className="login-flex">
          <form method="post" onSubmit={handleSubmit}>

            <label htmlFor="">Username</label>
            <input
              onChange={(e) => {
                setuser((curr) => {
                  return { ...curr, username: e.target.value };
                });
              }}
              type="text"
              name="username"
              value={user.username}
            />
            <label htmlFor="password">Password</label>
            <input
              onChange={(e) =>
                setuser((curr) => ({ ...curr, password: e.target.value }))
              }
              name="password"
              type="text"
              value={user.password}
            />
            <div className="log">
              <p>Dont have an Account? </p>
              <NavLink className="nav-link" to={"/register"}>
                Register
              </NavLink>
            </div>

            <button className="login-btn">Log In</button>
          </form>
        </div>
      </div>
        
        </>
    )
}
