import React, { useState } from "react";

export default function Component() {
  const [text, setText] = useState(); //Propiedad
  const [update, setUpdate] = useState(); //Propiedad de boton

  const textOnChange = (event) => {
    setText(event.target.value);
  };

  const buttonOnclick = () => {
    setUpdate(text);
  };

  return (
    <div>
      <input type="text" value={text} onChange={textOnChange} />
      <button onClick={buttonOnclick}>Actualizar</button>
      <p>Texto input: {text}</p>
      <p>Texto Actualizado: {update}</p>
    </div>
  );
}
