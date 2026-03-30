
import "./header.css"
import { NavLink, Outlet } from "react-router-dom";


export default function Navbar() {
return (
    <div>
    <div className="header">
        <div>
            <NavLink className="link" to="/"><h1>Logo</h1></NavLink>

        </div>
        <div>
            <ul>
                <li><NavLink className={({ isActive }) => isActive ? "custom-active link" : "link"} to="/">Home</NavLink></li>
                <li><NavLink className="link" to="/user/login">Login</NavLink></li>
                <li><NavLink className="link" to="/about">About</NavLink></li>
                <li><NavLink className="link" to="/in/user/search">Search</NavLink></li>
                <li><NavLink className="link" to="/in/user/service">Service</NavLink></li>
                <li><NavLink className="link" to="/users">users</NavLink></li>

                <li><NavLink className="link" to="/college">College</NavLink></li>

            </ul>

        </div>
    </div>
    <Outlet />
    </div>
)
}