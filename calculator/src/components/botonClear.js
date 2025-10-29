import React from "react";
import '../stylesheets/botonClear.css'

const BotonClear = (props) => {
    return (
        <div className = 'boton-clear'
        onClick = { props.handleClear }>
          {props.children}
        </div>
    )
}

export default BotonClear