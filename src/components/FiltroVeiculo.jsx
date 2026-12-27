import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/app.css';
import sa from '/sa.jpeg'

import CarList from "../components/CarList";
import CarAnunciatnte from '../components/CarAnunciatnte'

import santoantao from '../assets/sa.jpg'
import soncente from '../assets/sv.jfif'
import saonicolau from '../assets/sn.jpg'
import sal from '../assets/sal.avif'
import boavista from '../assets/bv.jpg'
import santiago from '../assets/st.jpg'
import fogo from '../assets/fg.jpg'
import brava from '../assets/br.jpg'
import maio from '../assets/maio.jpeg'



export default function FiltroVeiculo() {
  const { state } = useLocation() || {};
  const { cotacao } = useLocation() || {};
  const [moeda, setMoeda] = useState(""); // "euros", "dolares" ou "escudos"
  const anunciantes = "Teus Anuncios"
  const anuncios = "Empresas"
  const [ativo, setAtivo] = useState(false);
  const [regiao, setregiao] = useState(() => localStorage.getItem('filtro_ilha') || '');

  const navigate = useNavigate();

  // Estados do filtro
  // Estados do filtro
  const [primeiraRender, setPrimeiraRender] = useState(true);
  const [primeiraPesquisa, setPrimeiraPesquisa] = useState(true);
  const [aberto, fechado] = useState(false);

  const [veiculo, setVeiculo] = useState("");
  const [local, setLocal] = useState("");
  const [ilha, setIlha] = useState("");
  const [cambio,setCambio] = useState("")
  const [resultado, setResultado] = useState("");
  const [dados, setDados] = useState("");
  const [escudos, setEscudos] = useState(false);
  const [euros, setEuros] = useState(false);
  const [dolares, setDolares] = useState(false);
  const [localLevantamento, setLocalLevantamento] = useState(false);
  const [transmissaoManual, setTransmissaoManual] = useState("");
  const [transmissaoAutomatico, setTransmissaoAutomatico] = useState("");
  const [numeroPassageiroUm, setNumeroPassageiroUm] = useState("");
  const [numeroPassageiroQuatro, setNumeroPassageiroQuatro] = useState("");
  const [arCondicionado, setArcondicionado] = useState("");
  const [precoMin, setPrecoMin] = useState(0);
  const [precoMax, setPrecoMax] = useState(0);
  const [anunciante, setAnunciante] = useState("");
  const token = localStorage.getItem("token");
  
  const COLECTOR_API = import.meta.env.VITE_COLECTOR_API;
  const ANUNCIANTE_API = import.meta.env.VITE_ANUNCIANTE_API;
  const ANUNCIANTES_API = import.meta.env.VITE_ANUNCIANTES_API;
    
  // -----------------------------------
  // SEUS useEffect EXISTENTES
  // -----------------------------------

useEffect(()=>
  {
    if (primeiraPesquisa) {
  if (primeiraPesquisa && state?.localizacao?.length > 0) {
    setLocal(state.localizacao[0].ilha);
    setResultado(state.localizacao.length);
    setPrimeiraPesquisa(false);
  } else if (primeiraPesquisa) {
    setResultado(0);
    setPrimeiraPesquisa(false);
  }
         // não executa na primeira render
  }},[])
useEffect(() => {
  
  async function filtragemAnuncios() {
      if (primeiraRender) {
        setPrimeiraRender(false);
        return ; // não executa na primeira render
      }
      

      try {
        let ilha = local
       
        const rest = await fetch(`${ANUNCIANTE_API}/filtragem?local=${ilha}&automatico=${transmissaoAutomatico}&manual=${transmissaoManual}&passageiro_um=${numeroPassageiroUm}&passageiro_quatro=${numeroPassageiroQuatro}&ar_condicionado=${arCondicionado}&preco_min=${precoMin}&preco_max=${precoMax}&euros=${euros}`);
        const json = await rest.json();
        setResultado(json.localizacao.length);
        
        json.localizacao.map((carro,index)=>
          {
            json.marca[index].preco  = parseFloat(json.marca[index].preco / CambioValor(moeda)).toFixed(0) + ""
          }
        )

        navigate("/pesquisa", { state: json }); 
      } catch (error) {
        console.log(error)
      }
  }
 filtragemAnuncios () 
 
}, [
  transmissaoManual,
  transmissaoAutomatico,
  numeroPassageiroUm,
  numeroPassageiroQuatro,
  arCondicionado,
  precoMin,
  moeda,
  precoMax,
]);

  // -----------------------------------
  // Novo useEffect para navegar quando anunciante mudar
  // -----------------------------------
  useEffect(() => {
    if (anunciante) {
      navigate("/pesquisa", { state: anunciante });
    }
  }, [anunciante, navigate]);

  // -----------------------------------
  // Função para pesquisar veículos
  // -----------------------------------
function CambioValor(moeda){
if (moeda=="euros")
{
  return 110
}

if (moeda=="dolares")
{
  return 90   
}

return 1 
}
function RequestServidorCambio(){
    async function filtragemAnuncios() {
   
      try {
        
        const ilha = local
        const rest = await fetch(`${ANUNCIANTE_API}/filtragem?local=${ilha}&automatico=${transmissaoAutomatico}&manual=${transmissaoManual}&passageiro_um=${numeroPassageiroUm}&passageiro_quatro=${numeroPassageiroQuatro}&ar_condicionado=${arCondicionado}&preco_min=${precoMin}&preco_max=${precoMax}&euros=${euros}`);
        const json = await rest.json();
        
        setResultado(json.localizacao.length);
        navigate("/pesquisa", { state: json }); 

      } catch (error) {
        console.log(error)
      }
  }
      filtragemAnuncios()

}
  async function RequestServidor(e) {
    
    //if (token)
    //{


    //}
    
    //else
    //{
      e.preventDefault();
      try {
        const res = await fetch(`${ANUNCIANTE_API}/pesquisa_principal_inicio?veiculo=${veiculo}&locais=${local}`);
        const json = await res.json();
        setResultado(json.localizacao.length);
        navigate("/pesquisa", { state: json }); 
              

      } catch (error) {
        console.error("Erro na pesquisa:", error);
      }
 
    //}
  }
  async function RequestAnunciantes(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${ANUNCIANTES_API}/pesquisa_filtragem_inicio?ilha=${local}`);
      const json = await res.json();
      navigate("/anunciante", {state : json})
      setResultado(json.length)
    } catch (error) {
      console.error("Erro na pesquisa:", error);
    }
  }
  function mostrarImagem(){
      const local = localStorage.getItem('filtro_ilha');
       console.log("fffffffff ",local)
      if (local=="Santo Antão"){
             return sa
      } 

      if ( local=="São Vicente" ){
             return soncente
        
      } 
      if (local=="São Nicolau" ){
          return saonicolau
      } 
      if (local=="Sal" ){
          return sal
        
      } 
      if ( local=="Boa Vista"){
          return boavista
        
      } 
         if ( local=="Maio"){
          return maio
        
      } 
      if (local=="Santiago" ){
          return santiago
        console.log("brava",santiago)

      }
      if (local=="Fogo" ){
          return fogo
      }
      if (local=="Brava" ){
        return brava
        } 
 

  }
  // Função para buscar anunciantes
  function pesquisaIlha(){
   
   return <form onSubmit={RequestServidor} className='quadro-filtro'>
      <section className='pesq-geral'>
        <select
          className="filtro-ilha"
          name="local"
          value={local}
          onChange={e => setLocal(e.target.value)}
        >
          <option value="" disabled>Ilha</option>
          <option value="Santo Antão">Santo Antão</option>
          <option value="São Vicente">São Vicente</option>
          <option value="São Nicolau">São Nicolau</option>
          <option value="Sal">Sal</option>
          <option value="Boa Vista">Boa vista</option>
          <option value="Maio">Maio</option>
          <option value="Santiago">Santiago</option>
          <option value="Fogo">Fogo</option>
          <option value="Brava">Brava</option>
        </select>
        <button className='butao' type='submit'>Pesquisar</button>
      </section>
  </form>
   
}
 function  ilhaPesquisada(){
  
    return  (
      <div>
      <span className='ilha-pesquisada' >
    
        {local } 
      </span>
    <img className='img-ilha-levantamento' src={mostrarImagem()} alt="sa"></img> 
  </div>  
  )
  }

return (
    <div className='quadro-filtro'>
      
      <div className='btn-pesq'>
 
        <div className='filtro-card'>

          {/* Preço */}
        <form className='precario'>
          <div className='f'>
            <label className='text-titulo'>Preço</label>
            <hr/><br />

            <label className='checkbox-btn'>Euros</label>
            <input
              type='checkbox'
              name='moeda'
              checked={moeda === "euros"}
              onChange={() => setMoeda("euros")}
              className='checkbox-btn'
            />
            <br/>

            <label className='checkbox-btn'>Dólares</label>
            <input
              type='checkbox'
              name='moeda'
              checked={moeda === "dolares"}
              onChange={() => setMoeda("dolares")}
              className='checkbox-btn'
            />
            <br/>

            <label className='checkbox-btn'>Escudos</label>
            <input
              type='checkbox'
              name='moeda'
              checked={moeda === "escudos"}
              onChange={() => setMoeda("escudos")}
              className='checkbox-btn'
            />
            <br/>
          </div>
        </form>
        

          <br />

          {/* Transmissão */}
          <div className='f'>
            <label className='text-titulo'>Transmissão</label>
            <hr /><br />
            <label className='checkbox-btn'>Manual </label>
            <input type='checkbox' checked={transmissaoManual} onChange={(e) => setTransmissaoManual(e.target.checked)} /><br />
            <label className='checkbox-btn'>Automático </label>
            <input type='checkbox' checked={transmissaoAutomatico} onChange={(e) => setTransmissaoAutomatico(e.target.checked)} />
          </div>
          <br/>

          {/* Passageiros */}
          <div className='f'>
            <label className='text-titulo'>Número de passageiros</label>
            <hr /><br />
            <label className='checkbox-btn' >1-4</label>
            <input type='checkbox' className='checkbox-btn' value={numeroPassageiroUm} onChange={(e)=>{setNumeroPassageiroUm(e.target.checked)}} /><br />
            <label className='checkbox-btn'>Mais de 4</label>
            <input type='checkbox' className='checkbox-btn' value={numeroPassageiroQuatro} onChange={(e)=>{setNumeroPassageiroQuatro(e.target.checked)}}/><br />
          </div>
          <br />

          {/* GPS */}
          <div className='f'>
            <label className='text-titulo'>Ar Condicionado</label>
            <hr /><br />  
            <label className='checkbox-btn'>Sim </label>
            <input type='checkbox' checked={arCondicionado} onChange={(e) => setArcondicionado(e.target.checked)} /><br />
          </div>
          <br />

          {/* Preço mínimo/máximo */}
          <div className='f'>
            <label className='text-titulo'>Preço</label>
            <hr /><br />
            <select className='categ-precoMin' value={precoMin} onChange={e => setPrecoMin(e.target.value)}>
              <option value={0}>Até</option>
              <option value={1000}>
                {moeda > 0 ? `${(1000 / CambioValor(moeda)).toFixed(1)}$` : 'Sob consulta'}
              </option>
              <option value={5000}>
                {moeda > 0 ? `${(5000 / CambioValor(moeda)).toFixed(1)}$` : 'Sob consulta'}
              </option>
              <option value={6000}>
                {moeda > 0 ? `${(6000 / CambioValor(moeda)).toFixed(1)}$` : 'Sob consulta'}
              </option>
              <option value={7000}>
                {moeda > 0 ? `${(7000 / CambioValor(moeda)).toFixed(1)}$` : 'Sob consulta'}
              </option>
              <option value={8000}>
                {moeda > 0 ? `${(8000 / CambioValor(moeda)).toFixed(1)}$` : 'Sob consulta'}
              </option>
              <option value={10000}>
                {moeda > 0 ? `${(10000 / CambioValor(moeda)).toFixed(1)}$` : 'Sob consulta'}
              </option>
            </select>

          </div>

        </div>  
      </div>
      <div className='search_islands'>
          <div className="entidades-levantamento">
              <div className='texto'>
                  <p className='text-titulo'>
                      {localLevantamento?pesquisaIlha():ilhaPesquisada()}
                  </p>
                  <div className='divid'>
                    <p className='lev-local'>
                        ILHA
                    </p> 
                    <div className='button-mod'>
                        <button className="modificar-btn" onClick={()=>{ setAtivo(!ativo) ;setLocalLevantamento(!localLevantamento)}} >{ativo ? "Voltar":"Modificar"} </button>

                    </div>
                  </div>

              </div>  
              <div className='filtragem-radio'>
                      <button  className="anuncio-btn" onClick={RequestServidor} >Anuncios</button>        
                      <button className="anunciantes-btn" onClick={RequestAnunciantes}>{token?anunciantes:anuncios}</button>              
              </div>
                <div>{resultado} Resultados encontrados</div>
      <hr />
          </div>   
         <CarList/> 
         <CarAnunciatnte/>
      {/* Formulário de pesquisa */}
 
 
      </div> 
    </div>
  );
}
