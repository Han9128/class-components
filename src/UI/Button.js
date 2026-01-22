
import React, { Component } from "react";
import "./button.css"

class Button extends Component{

    render(){
        return (
        <div className="btn">
        <button onClick={this.props.onClick} >{this.props.children}</button>
        </div>
    )
    }
}

// function Button({children,onClick}){

//     return (
//         <div className="btn">
//         <button onClick={onClick} >{children}</button>
//         </div>
//     )
// }

export default Button;