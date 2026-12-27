import React from 'react';
import AnuncCard from './AnuncCard';
import { useLocation } from 'react-router-dom';

export default function CarAnunciante({ dado }) {
  const { state } = useLocation() || {};

  // Usa o state da rota ou, caso não exista, a prop 'dado'
  const listaAnunciantes = state || dado;

  // Garante que é um array e que tem pelo menos um item
  if (!Array.isArray(listaAnunciantes) || listaAnunciantes.length === 0) {
    return <div>Nenhum anunciante encontrado</div>;
  }

  return (
    <div className="lista-anunc">
      {listaAnunciantes.map((anunciante, index) => (
        <AnuncCard
          key={anunciante.id_anunciante ?? index}
          anunciante={anunciante}
        />
      ))}
    </div>
  );
}
