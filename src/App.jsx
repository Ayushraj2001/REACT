
import { Routes, Route, Link, Navigate } from "react-router-dom"
import Home from "./Home.jsx"
import About from "./About.jsx"
import Navbar from "./navbar.jsx";
import Login from "./Login.jsx";
import PageNotFound from "./pageNotFound.jsx";
import College from "./college.jsx";
import Department from "./department.jsx";
import Details from "./details.jsx";
import Student from "./student.jsx";
import Search from "./search.jsx";
import Service from "./service.jsx";
import UserList from "./user.jsx";
import UserDetails from "./userDetails.jsx";
import Jsondata from "./Lec73.jsx";
function App() {
  

  return (
    <>
    
  
     { /*<Navbar/>*/}
     {/*}
    <Routes>
      <Route element={<Navbar />} >


          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user/login" element={<Login />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/users/:id?" element={<UserDetails />} />
          <Route path="/users/:id/:name?" element={<UserDetails />} />

        
          <Route path="in">
            <Route path="user">
            <Route path="search" element={<Search />} />
            <Route path="service" element={<Service />} />
          </Route>
          </Route>
      </Route>

      
      
      <Route path="/college" element={<College />}>
        <Route index element={<Student />} />
        <Route path="departments" element={<Department />} />
        <Route path="details" element={<Details />} />
      
      </Route>

      <Route path="/*"    element={<PageNotFound />} />
      {/*<Route path="*" element={<Navigate to="/" />} />
    </Routes>
      
*/}

<Jsondata/>

    </>
  )
}

export default App;
