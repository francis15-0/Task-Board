import React, { useEffect, useState } from "react";
import "../styles/register.css";
import background1 from "../assets/background1.jpeg";
import background2 from "../assets/background2.png";
import { NavLink } from "react-router";
import type { user } from "../types/user";
export default function Register() {
  const [user, setuser] = useState<user>({
    email: "",
    username: "",
    password: "",
  });
  useEffect(() => {
    document.body.style.backgroundImage = `url(${background2})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
        return
    }
  };
  return (
    <>
      <div className="background">
        <div className="form-flex">
          <form method="post" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              onChange={(e) =>
                setuser((curr) => ({ ...curr, email: e.target.value }))
              }
              type="text"
              name="email"
              value={user.email}
            />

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
            <label htmlFor="password">Pasword</label>
            <input
              onChange={(e) =>
                setuser((curr) => ({ ...curr, password: e.target.value }))
              }
              name="password"
              type="text"
              value={user.password}
            />
            <div className="log">
              <p>Already have an Account? </p>
              <NavLink className="nav-link" to={"/login"}>
                Log in
              </NavLink>
            </div>

            <button className="register-btn">Register</button>
          </form>
        </div>
      </div>
    </>
  );
}
