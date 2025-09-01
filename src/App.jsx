import "./App.css";
import Useeffecthook from "./Useeffecthook";
import Usememohook from "./Usememohook";
import Userefhook from "./Userefhook";
import Usestateeg from "./Usestate";

const list = [
  {
    title: "React",
    url: "https://reactjs.org/",
    author: "Jordan Walke",
    num_comments: 3,
    points: 4,
    objectID: 0,
  },
  {
    title: "Redux",
    url: "https://redux.js.org/",
    author: "Dan Abramov, Andrew Clark",
    num_comments: 2,
    points: 5,
    objectID: 1,
  },
];
function App() {
  return (
    <div>
      <h1>Parent component</h1>
      <Search />
      <hr />
      <List />
      <hr />
      <Usestateeg />
      <hr />
      <Useeffecthook />
      <hr />
      <Userefhook />
      <hr />
      <Usememohook />
    </div>
  );
}
function Search() {
  console.log("search");
  return (
    <div>
      <label htmlFor="search">Search:</label>
      <input id="search" type="text"></input>
    </div>
  );
}

function List() {
  return (
    <ul>
      {list.map(function (item) {
        return (
          <li key={item.objectID}>
            <span>
              <a href={item.url}>{item.title}</a>
            </span>
            <span>{item.author}</span>
            <span>{item.num_comments}</span>
            <span>{item.points}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default App;
