import React, { Component } from "react";
import "./userItem.css"

// for class component we use the react Component package and define our componet as inherited child
// any props come in this.props of Component calss and using this we access those.
class UserItem extends Component{

    componentWillUnmount(){
        console.log("userItem unmounted")
    }
    render(){
        // this does not return the jsx because when we give a new line after return statement 
        // then js automatically insert semicolon and late code is not reached. There fore always enclose return in () write code in same line of return.
        // return 
        // <>
        // {dummyUser.map((user) => <div className="users" key={user.id}>
        //     <button>{user.name}</button>
        // </div>)}
        // </>

        return( 
        <>
        {this.props.users.map((user) => <div className="users" key={user.id}>
            <button>{user.name}</button>
        </div>)}
        </>)
    }
}

    // function UserItem(){
    //     return (
    //         <>
    //         {dummyUser.map((user) => <div className="users" key={user.id}>
    //             <button>{user.name}</button>
    //         </div>)}
    //         </>
    //     )
    // }

export default UserItem;