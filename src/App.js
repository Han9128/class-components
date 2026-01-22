import React, { Component, useState } from "react";
import Button from "./UI/Button";
import UserItem from "./components/UserItem";

class App extends Component{
  constructor(){
    super();
    this.state = {
      showUser:false,
    }
    // bind method:
    // In class components, methods lose this context when passed as callbacks. so we need to 
    // bind this to use that method as a callback
    this.handleButtonClick = this.handleButtonClick.bind(this);
  }

  // when we use state as hook and functional component then updating state replace the previous 
  // state but when we use state in class component then it does not replace but it merges in 
  // the previous state
  handleButtonClick(){
    this.setState((prevState)=>{
      return {showUser:!prevState.showUser}
    });
  }

  render(){
    return (
    <>
    {!this.state.showUser? <Button onClick={this.handleButtonClick}>Show User</Button>:
    <div className="container">
      <Button onClick={this.handleButtonClick}>Hide User</Button>
      <UserItem />
    </div>
    }
    
    </>)
  }
}

// function App() {
//   const [showUser,setShowUser] = useState(false);
//   function handleButtonClick(){
//     setShowUser((prev)=> !prev);
//   }
//   return (
//     <>
//     {!showUser? <Button onClick={handleButtonClick}>Show User</Button>:
//     <div className="container">
//       <Button onClick={handleButtonClick}>Hide User</Button>
//       <UserItem />
//     </div>
//     }
    
//     </>
//   );
// }

export default App;
