import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import userContext from './store/user-context';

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

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <userContext.Provider value={{users:dummyUser}}>
    <App />
    </userContext.Provider>
);
// Lifecycle Methods (Class Components)
//
// There are three main lifecycle methods in class-based components.
// They are conceptually similar to useEffect in functional components.

// 1. componentDidMount:
// Runs ONCE after the component is mounted (first render).
// Equivalent to useEffect(() => {}, [])
// Commonly used for API calls, subscriptions, and initial setup.


// 2. componentDidUpdate:
// Runs AFTER EVERY update (any state or prop change).
// Equivalent to useEffect without a dependency array.
//
// ⚠️ Important:
// Calling setState unconditionally here will cause an infinite loop.
// Always compare prevProps or prevState before calling setState.


// 3. componentWillUnmount:
// Runs just before the component is removed from the DOM.
// Equivalent to the cleanup function returned from useEffect.
// Used for cleanup like removing event listeners or clearing timers.


// Class components do not have dependencies — we manually control updates using previous state/props.
