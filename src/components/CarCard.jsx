  import React from 'react'
  import logo from '/foto.jpeg'
  import '../styles/app.css'
import pic from '/images.png'

  function cambio(){
    console.log(car.fotografia)
  }
  export default function  CarCard({ car, anunciante, nome,ilha,link}) {

 
    return (
      <div className="car-card">
        <div>   
        <img
          src={car.fotografia}
          alt={`${car.make} ${car.model}`}
          className="car-img"
            onError={(e) => {
                e.currentTarget.onerror = null; // evita loop infinito
                e.currentTarget.src = pic;      // usa a variável pic diretamente
              }}
        />
        <h4 className="div-marca"> {car.marca && car.marca !== "None" && car.marca !== "null" ? car.marca : "Não identificado"}</h4>
        </div>
        <div className="car-bodi">
         <p><span className='titulo_anunc'>Assentos</span>: {car.numero_passageiro && car.numero_passageiro !== "None" && car.numero_passageiro !== "null" ? car.numero_passageiro : "Não informado"}</p><br/>
        <p><span className='titulo_anunc'>Transmissao</span>: {car.transmissao && car.transmissao !== "None" && car.transmissao !== "null" ? car.transmissao : "Não identificada"}</p><br/>
        <p><span className='titulo_anunc'>Modelo</span>: {car.modelo && car.modelo !== "None" && car.modelo !== "null" ? car.modelo : "Não identificado"}</p><br/>
        <p><span className='titulo_anunc'>Ar Condicionado</span>: {car.ar_condicionado && car.ar_condicionado !== "None" && car.ar_condicionado !== "null" ? car.ar_condicionado : "Não Informado"}</p><br/>

        </div>
        <div className="car-link">
          <h4>Empresa:</h4>
          <h4>{anunciante}</h4><br/>
          <a href={car.link} target={car.link} rel="noopener noreferrer" className="butao-link">Mostrar</a>
        </div>
      
        <div className="car-link">
          <h4 >{car.preco? car.preco + "$" :"Sob Consulta"}  </h4>
          <p>Diaria</p>
        </div>
    
      </div>
    )
  }
