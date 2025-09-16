import {useState, useEffect} from 'react';

function App(){
  const [contador, setContador] = useState(0);

    useEffect(() =>{
    if (contador > 3) {
      return() => {
        console.log('Postagem Bombando')
      }
    }
  },[contador])

  const contadorCurtidas = () => {
    setContador(contador + 1);
    console.log("+1 curtida")
  }

  const reduzirCurtidas = () => {
    if (contador > 0){
      setContador(contador - 1);
    }
  }

  return(
    <div>
      <button onClick={contadorCurtidas}>Aumentar Curtidas</button>
      <span> Curtidas: {contador} </span>
      <button onClick={reduzirCurtidas}>Diminuir Curtidas</button>
    </div>
  );
}

export default App;