import React from "react";
import "./userItem.css"
const dummyUser = [
    {
        id:1,
        name:"Thomas",
    },
    {
        id:1,
        name:"Arthur",
    },
    {
        id:1,
        name:"John",
    },
    {
        id:1,
        name:"Finn",
    }
];

function UserItem(){
    return (
        <>
        {dummyUser.map((user) => <div className="users" key={user.id}>
            <button>{user.name}</button>
        </div>)}
        </>
    )
}

export default UserItem;