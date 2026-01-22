import React, { Component} from "react";
import Button from "./UI/Button";
import UserItem from "./components/UserItem";
import "./app.css"

const dummyUser = [
    {
        id:1,
        name:"Thomas shelby",
    },
    {
        id:2,
        name:"Arthur shelby",
    },
    {
        id:3,
        name:"John shelby",
    },
    {
        id:4,
        name:"Finn shelby",
    }
];

class App extends Component{
  constructor(){
    super();
    this.state = {
      showUser:false,
      searchText: "",
      filteredUser:[],
    }
    // bind method:
    // In class components, methods lose this context when passed as callbacks. so we need to 
    // bind this to use that method as a callback
    this.handleButtonClick = this.handleButtonClick.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
  }

  // when we use state as hook and functional component then updating state replace the previous 
  // state but when we use state in class component then it does not replace but it partially merges in 
  // the previous state that is if we have mutiple states then chaning one just update that state
  //  there and all other has their old values.

  handleButtonClick(){
    this.setState((prevState)=>{
      return {showUser:!prevState.showUser}
    });
  }

  handleSearchChange(event){
    const searchedText = event.target.value.toLowerCase();
    // console.log(searchedText);
    this.setState({
      searchText:searchedText
    })
  }

  // this runs the first time page loads only. It does not run on every render.

  componentDidMount(){
    this.setState({
      filteredUser: dummyUser
    })
  }

  // this method take two arguments prevProps and prevState this two argument contain prev 
  // render props and pre render state respectively
  componentDidUpdate(prvProps,prevState){

    // if we donot apply this conditon this goes in infinite loop becasue every tiem component 
    // renders the fileterUser get assigned new reference for array even if it is empty or items 
    // did not change. since react compares reference not content so it thinks that state 
    // filteredUser changed and keep running infinitely.

    if(prevState.searchText !== this.state.searchText){
      // console.log("running");
        this.setState({
        filteredUser: dummyUser.filter((user)=>user.name.toLowerCase().includes(this.state.searchText))
      })
    }
  }

  render(){
    return (
    <>
    {!this.state.showUser? <Button onClick={this.handleButtonClick}>Show User</Button>:
    <div className="container">
      <div className="search">
        <input type="text" placeholder="search user" value = {this.state.searchText} onChange={this.handleSearchChange}></input>
      </div>
      <Button onClick={this.handleButtonClick}>Hide User</Button>
      <UserItem users={this.state.filteredUser} />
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
