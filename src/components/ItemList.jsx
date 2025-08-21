import { useState, useCallback } from "react";

function Item({ item, onDelete }) {
  return (
    <li>
      {item}
      <button onClick={() => onDelete(item)}>Hapus</button>
    </li>
  );
}

export default function ItemList() {
  const [items, setItems] = useState(["Apel  ", "Jeruk  ", "Mangga  "]);

  const handleDelete = useCallback(
    (item) => {
      setItems((prev) => prev.filter((i) => i !== item));
    },
    []
  );

  return (
    <div>
      <h2>Daftar Item</h2>
      <ul>
        {items.map((item) => (
          <Item key={item} item={item} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}
