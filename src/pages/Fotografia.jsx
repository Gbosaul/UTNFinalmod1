import React from 'react'
import Grid from '../components/Grid';
import { gridData } from '../utils/gridData';

function Fotografia() {
  const mostrarPh = (id) =>{
  const data = gridData.find((item) => item.id === id);

  return <Grid {...data} />;
}

  return (
    <>
    <article className='foto-article'>
      <h1>FOTOGRAFÍA</h1>
      <div className="fotos-wrap">
        {mostrarPh(1)}
        {mostrarPh(2)}
        {mostrarPh(3)}
        {mostrarPh(4)}
        {mostrarPh(5)}
        {mostrarPh(6)}
      </div>
      </article>
    </>
  )
}

export default Fotografia