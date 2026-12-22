import React from 'react'
import useFetch from '../hooks/useFetch'
import { fetchCars } from '../services/api'
import CarCard from './CarCard'
import DivEspaco from './DivEspaco'
import '../styles/app.css'
import logo from '/racv.png'
import uta from '/uta.png'
import { useNavigate, useLocation } from 'react-router-dom';
import ilha from '../assets/tree-palm.png'
import casa from '../assets/house.png'
import inicio from '../assets/building-complex.png'
import atencao from '../assets/circle-letter-i.png'


export default function  HomeHead(props) {
  const  sessaoUser = localStorage.getItem("dados")
  const anuncios = "Anúncios";
  const Login = "Login";
  const notificacao = "Notificações";
  const regstiro = "Regstiro";
  const x = "";
  const COLECTOR_API = import.meta.env.VITE_COLECTOR_API;
  const ANUNCIANTE_API = import.meta.env.VITE_ANUNCIANTE_API;
  const ANUNCIANTES_API = import.meta.env.VITE_ANUNCIANTES_API;
     

  const url = useNavigate();

  function requestLogin(){

    url("/Login")
  }
  
  function requestRegistar(){
    if (sessaoUser)
    {
      async function RequestServidor(e)
      {
       // e.preventDefault(); // evita reload da página
        try {
            const res = await fetch(`${ANUNCIANTE_API}/pesquisa_principal_inicio?veiculo=${""}&locais=${""}`);
            const json = await res.json(); // pega os dados
            console.log("ddd",json)
            url("/pesquisa", { state: json }); // passa diretamente o json para a rota
        } catch (error) {
          console.log(error)
        }   
    
      } 
      RequestServidor()
    
    }
    else
    {
      url("/registrar")   
    }
  }
  
  function home()
  {
    console.log("kdk")
    url("/")      
  }
  
  function sair(){
    localStorage.clear()
    url("/")    
  }
  
  return (

    <nav >
        <ul >
            <picture>
              <img  src={logo} alt="RACV Logo" onClick={home}/>
              <p className='rent' >Rent a Car Cabo Verde</p>
            </picture>
            
            <li >
              <img src={casa} alt="" className='pic-menu' />
              <a href="https://github.com/Ruifortescv" target="_blank"> Rui fortes</a>
              </li>
    
            <li id="inicio">
              <img src={atencao} alt="" className='pic-menu' onClick={home}/>
              <a href="#missao" > Missão</a>
            </li>
             <a href="#ilhas" onClick={home} >
            <li >
              <img src={ilha} alt="" className='pic-menu' onClick={home} />
               Ilhas
            </li>
            </a>
        </ul>
      </nav>

  )
}