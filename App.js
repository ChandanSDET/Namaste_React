const parent = React.createElement(
    "div",
    { id: "parent", key: "parent" },
   [
     React.createElement(
        "div",
        { id: "child1", key: "child1" },
       [React.createElement("h1", { id: "title1"}, "Hello World from React"),
        React.createElement("h2", { id: "title2"}, "Jai Shree Ram")
       ]
    ),
     React.createElement(
        "div",
        { id: "child2", key: "child2" },
       [React.createElement("h1", { id: "title1.1"}, "Hello World from React"),
        React.createElement("h2", { id: "title1.2"}, "Jai Shree Ram")
       ]
    )
   ]
);
// const ele = React.createElement(
//     "h1",
//     { id: "title", key: "h1" },
//     "Hello World from React"
// );
// console.log(ele);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);