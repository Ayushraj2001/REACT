

import "./App.css";
import { useState } from "react";
import { useEffect } from "react";
export default function Jsondata() {

    const[userData, setUserData] = useState([]);

    useEffect(() => {
        fetchData();
    
        
    }, []);

    async function fetchData() {

        const url="http://localhost:3000/posts";
        const response = await fetch(url);
        const data = await response.json();
        setUserData(data);
        
    }


    return (
        <div>
            <ul className="list-body list-head">
                <li>id </li>
                <li>title</li>
                <li>views</li>
            </ul>

            {
                userData && userData.map((user) => (
                    <ul className="list-body" key={user.id}>
                        <li> {user.id} </li>
                        <li> {user.title}</li>
                        <li>{user.views}</li>
                        
                    </ul>
                )
                )
            }

    
        </div>
    )
}
