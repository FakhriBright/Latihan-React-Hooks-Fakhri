import { useEffect, useRef } from "react";

export default function FormFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Form Input Fokus</h2>
      <input ref={inputRef} placeholder="Ketik sesuatu..." />
    </div>
  );
}
