import { useLayoutEffect, useState } from "react";

export default function ScrollPosition() {
  const [pos, setPos] = useState(0);

  useLayoutEffect(() => {
    function updateScroll() {
      setPos(window.scrollY);
    }
    window.addEventListener("scroll", updateScroll);
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <div style={{ height: "200vh", padding: "20px" }}>
      <h2>Scroll Position</h2>
      <p>Scroll Y: {pos}px</p>
    </div>
  );
}
