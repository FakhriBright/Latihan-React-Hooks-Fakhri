// src/components/ImperativeHandleDemo.jsx
import React, { useRef, forwardRef, useImperativeHandle } from "react";

// Komponen CustomInput pakai forwardRef
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    }
  }));

  return <input ref={inputRef} type="text" placeholder="Ketik di sini..." />;
});

export default function ImperativeHandleDemo() {
  const inputRef = useRef();

  return (
    <div>
      <h3>useImperativeHandle Demo</h3>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Fokuskan Input</button>
    </div>
  );
}
