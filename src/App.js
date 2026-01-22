import React, { useState } from "react";
import Button from "./UI/Button";
import UserItem from "./components/UserItem";

function App() {
  const [showUser,setShowUser] = useState(false);
  function handleButtonClick(){
    setShowUser((prev)=> !prev);
  }
  return (
    <>
    {!showUser? <Button onClick={handleButtonClick}>Show User</Button>:
    <div className="container">
      <Button onClick={handleButtonClick}>Hide User</Button>
      <UserItem />
    </div>
    }
    
    </>
  );
}

export default App;
