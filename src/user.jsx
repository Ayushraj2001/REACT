
import { Link } from "react-router-dom";
function UserList() {
    const userData=[
        {id:1,name:"Ayush",age:22},
        {id:2,name:"Rahul",age:21},
        {id:3,name:"Rohit",age:23},
        {id:4,name:"Suman",age:22},
        {id:5,name:"Ankit",age:24},
        {id:6,name:"Pooja",age:21},
        {id:7,name:"Neha",age:22},
        {id:8,name:"Amit",age:23},
        {id:9,name:"Priya",age:21},
        {id:10,name:"Vikram",age:24},
    ]


    return (
        <div>
            <h1>User Component</h1>
            {
                userData.map((user)=>(
                    <div key={user.id}>
                    <h2> <Link to={`/users/${user.id}`}>{user.name}</Link></h2>
                    </div>
                ))
            }

            <h1> userlist with name in url</h1>
            {
                userData.map((user)=>(
                    <div key={user.id}>
                    <h2> <Link to={`/users/${user.id}/${user.name}`}>{user.name}</Link></h2>
                    </div>
                ))
            }
        </div>
    )
}
export default UserList;