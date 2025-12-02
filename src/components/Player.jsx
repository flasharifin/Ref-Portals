import { useState, useRef } from "react";

export default function Player() {
  const [name, setName] = useState("unknown entity");
  const playerName = useRef();

  function handlerClick() {
    setName(playerName.current.value);
    playerName.current.value = "";
    console.log(name);
  }

  return (
    <section id="player">
      {/* shorcut of ternary operation */}
      <h2>Welcome {name ?? "unknown entity"}</h2> 
      <p>
        <input ref={playerName} type="text" />
        <button onClick={handlerClick}>Set Name</button>
      </p>
    </section>
  );
}
