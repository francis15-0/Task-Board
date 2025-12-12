import { useEffect, useState } from "react";
import '../styles/register.css'
import background1 from '../assets/background1.jpeg'
import { NavLink } from "react-router";
export default function Register() {
    useState()
  useEffect(() => {
    document.body.style.backgroundImage = `url(${background1})`
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
  }, []);
  return (
    <>
    <div className="background">
      <div className="form-flex">
        <form action="">
          <label htmlFor="email">Email</label>
          <input type="text" name="email" />
          <label htmlFor="password">Pasword</label>
          <input name="password" type="text" />
          <div className="log">
            <p>Already have an Account </p>
            <NavLink className="button-link" to={'/login'} >Log in</NavLink>
          </div>
          
          <button className="register-btn">Register</button>
          
        </form>
      </div>

    </div>
    </>
  );
}
