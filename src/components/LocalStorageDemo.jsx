// LocalStorageDemo.jsx
import useLocalStorage from "./useLocalStorage";

export default function LocalStorageDemo() {
  const [name, setName] = useLocalStorage("name", "");

  return (
    <div>
      <h2>useLocalStorage Demo</h2>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Halo, {name}</p>
    </div>
  );
}
