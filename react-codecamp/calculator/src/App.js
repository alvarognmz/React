import './App.css';
import { evaluate } from 'mathjs'
import logo from './images/logo.svg'
import Boton from './components/boton.js'
import Pantalla from './components/pantalla.js'
import BotonClear from './components/botonClear.js'
import { useState } from 'react';

function App() {
  const [input, setInput] = useState('')

  const agregarInput = (val) => {
    setInput(input + val)
  }

  const showResult = () => {
    if(input) {
      setInput(evaluate(input))
    } else {
      alert("Por favor ingrese valores para calcular")
    }

  }

  return (
    <div className='App'>
      <div className='logo-contenedor'>
        <img
        src = {logo}
        className='logo'
        alt = 'El logo del proyecto' />
      </div>
      <div className='contenedor-calculadora'>
        <Pantalla input= { input }/>
        <div className='fila'>
          <Boton handleClick = { agregarInput }>1</Boton>
          <Boton handleClick = { agregarInput }>2</Boton>
          <Boton handleClick = { agregarInput }>3</Boton>
          <Boton handleClick = { agregarInput }>+</Boton>
        </div>
        <div className='fila'>
          <Boton handleClick = { agregarInput }>4</Boton>
          <Boton handleClick = { agregarInput }>5</Boton>
          <Boton handleClick = { agregarInput }>6</Boton>
          <Boton handleClick = { agregarInput }>-</Boton>
        </div>
        <div className='fila'>
          <Boton handleClick = { agregarInput }>7</Boton>
          <Boton handleClick = { agregarInput }>8</Boton>
          <Boton handleClick = { agregarInput }>9</Boton>
          <Boton handleClick = { agregarInput }>*</Boton>
        </div>
        <div className='fila'>
          <Boton handleClick = { showResult }>=</Boton>
          <Boton handleClick = { agregarInput }>0</Boton>
          <Boton handleClick = { agregarInput }>.</Boton>
          <Boton handleClick = { agregarInput }>/</Boton>
        </div>
        <div className='fila'>
          <BotonClear handleClear = { () => setInput('')}>Clear</BotonClear>
        </div>
      </div>
    </div>
  );
}

export default App;
