import { Link, NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";

function College() {
return (

    <div className="college" style={{textAlign: 'center'}}>
    <h1>College</h1>
<h1><Link className="link" to="/">go back to home</Link></h1>
    <NavLink className="link" to="/">students</NavLink>
    <NavLink className="link" to="departments">Departments</NavLink>
    <NavLink className="link" to="details">college Details</NavLink>
    <Outlet/>
    
    </div>
)
}
export default College;