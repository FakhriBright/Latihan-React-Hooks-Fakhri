import Counter from "./components/Counter";
import Users from "./components/Users";
import FormFocus from "./components/FormFocus";
import Factorial from "./components/Factorial";
import ItemList from "./components/ItemList";
import TodoReducer from "./components/TodoReducer";
import ThemeDemo from "./components/ThemeContext";
import ScrollPosition from "./components/ScrollPosition";
import CustomInput from "./components/CustomInput";
import LocalStorageDemo from "./components/LocalStorageDemo";
import "./App.css";

export default function App() {
  return (  
    <div className="app">
      <h1 className="title">M.Fakhri Rizkian’s React Hooks Playground</h1>

      <div className="grid">
        <div className="card"><Counter /></div>
        <div className="card"><Users /></div>
        <div className="card"><FormFocus /></div>
        <div className="card"><Factorial /></div>
        <div className="card"><ItemList /></div>
        <div className="card"><TodoReducer /></div>
        <div className="card"><ThemeDemo /></div>
        <div className="card"><ScrollPosition /></div>
        <div className="card"><CustomInput /></div>
        <div className="card"><LocalStorageDemo /></div>
      </div>
    </div>
  );
}
