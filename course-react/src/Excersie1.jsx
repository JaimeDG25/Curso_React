import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function Box(props) {
    return (
    <div style={{ border: "2px solid blue", padding: "10px" }}>
        {props.children}
    </div>
    
    );
}
function Mousey(){
    const [text, setText] = useState("Pasa el mouse aquí 👇");
    function run_now() {
    setText("🔥 El mouse está encima!");
    }

    function reset() {
        setText("Pasa el mouse aquí 👇");
    }
    return (
        <>
        <div
        onMouseOver={run_now}
        onMouseOut={reset}
        style={{
            padding: "20px",
            border: "2px solid blue",
            width: "250px",
            textAlign: "center",
            cursor: "pointer",
        }}
        >
            {text}
        </div>
        </>
    );
}

function Profile() {
    return <h2>Welcome back! 👋</h2>;
}

function App({ isLoggedIn }) {
    return (
        <>
        <h1>My Application</h1>
        {isLoggedIn && <Profile />}
        </>
    );
}

function GroceryList() {
    const items = [
        {id: 1, name: 'bread'},
        {id: 2, name: 'milk'},
        {id: 3, name: 'eggs'}
    ];

    return (
        <>
        <h1>Grocery List</h1>
        <ul>
            {items.map((item) => 
            <li key={item.id}>{item.name}</li>)}
        </ul>
        </>
    );
}

function Family() {
    const names = ['Jane', 'John', 'Mike'];
    return (
        <>
            <ul>
                {names.map((x) => <li>{x}</li>)}
            </ul>
        </>
    )
};

function Excersie1() {
    return (
        <>
        <Box>
            <h2>Soy Box 📦</h2>
        </Box>
        <Mousey />
        <App isLoggedIn={true}></App>
        <GroceryList />
        <Family></Family>
        </>
    );
}

export default Excersie1