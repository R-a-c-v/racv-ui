  import React , {useState, version} from 'react'
  import useFetch from '../hooks/useFetch'
  import { fetchCars } from '../services/api'
  import CarCard from './CarCard'
  import DivEspaco from './DivEspaco'
  import '../styles/app.css'
  import { Link} from 'react-router-dom'
  import { useNavigate } from "react-router-dom";
  import logo from '/racv.png'
  import lupa from '/lupa.png'
  import empresa from '/empresa.png'
  import audi from '../assets/audi.png'
  import renault from '../assets/renault.png'
  import ford from '../assets/ford.png'
  import hundai from '../assets/hundai.png'
  import wolvs from '../assets/wolvs.png'
  import Toyota from '../assets/Toyota.png'
  import luneta from '../assets/lupa.png'
  import carro from '../assets/car.png'
  import mapa from '../assets/map-pinned.png'
  import brava from '../assets/br.jpg'
  import boavista from '../assets/bv.jpg'
  import santoantao from '../assets/sa.jpg'
  import sal from '../assets/sal.avif'
  import santiago from '../assets/st.jpg'
  import soncente from '../assets/sv.jfif'
 
  import { useEffect } from 'react'


  export function HomeContent(props) {
    const COLECTOR_API = import.meta.env.VITE_COLECTOR_API;
    const ANUNCIANTE_API = import.meta.env.VITE_ANUNCIANTE_API;
    const ANUNCIANTES_API = import.meta.env.VITE_ANUNCIANTES_API;
    
    const navigate = useNavigate();
    
    const [locais, setLocais] = useState("");
    const [veiculo, setVeiculo] = useState("");
    const [dados, setDados] = useState([]);
    const [pesquisa, setPesquisa] = useState([]);
      const lista = []
    async function RequestServidor(e) {
    e.preventDefault();
    localStorage.setItem('filtro_ilha', locais);
    
    try {
          
          const res = await fetch(`${ANUNCIANTE_API}/pesquisa_principal_inicio?veiculo=${veiculo}&locais=${locais}`);
          const json = await res.json(); // pega os dados
         
          navigate("/pesquisa", { state: json }); // passa diretamente o json para a rota
      } catch (error) {
        console.log(error)
      }   
    }

    return (
      
      <main className='main-imagem' >
          <figure>
            <h1>
              Explore Cabo verde ao Volante 
            </h1>
            <p>
              Encontre veiculos de aluguer em diferentes ilhas 
           </p>
          </figure>

            
          <form onSubmit={RequestServidor}>
              <select
                  className="fitro-locais-geral"
                  placeholder="Escolha a ilha"
                  value={locais}
                  type='text'
                  name='locais'
                  onChange={(e) => setLocais(e.target.value)}
                > 
                  <option value="" disabled>Escolha a Ilha</option>
                  <option value="Santo Antão">Santo Antão</option>
                  <option value="São Vicente">São Vicente</option>
                  <option value="São Nicolau">São Nicolau</option>
                  <option value="Sal">Sal</option>
                  <option value="Boavista">Boavista</option>
                  <option value="Maio">Maio</option>
                  <option value="Santiago">Santiago</option>
                  <option value="Fogo">Fogo</option>
                  <option value="Brava">Brava</option>
                </select>
                 
              <button className='butao' type='submit'>
                <img src={luneta} alt="" className='icone-button'/>
                 Pesquisa os veiculos
              </button>
            </form>
        <section className='main-apresentacao' id="missao">
            <div className='titulo_racv'>  
                <img className='logoracv'  src={logo} alt="RACV Logo"/>
                <p >Rent a Car Cabo verde</p>
            </div>
        <section className='missao'>  
            <div className='quadro_conteudo_esq'> 
                <p className='font-racv'>
                <img className='logo-lupa' src={mapa} alt="RACV Logo"  />
                      Ilhas cobertas
                </p> 
                <br/>
                Preços e carros de empresas locais em todas as ilhas. Verifica o teu carro. 
            </div>

        <div className='quadro_conteudo_dir'>
          <p className='font-racv'> 
            <img className='logo-lupa' src={empresa} alt="RACV Logo"  />
              Descobre os negócios locais
            </p>
            <br/>
            Rent-a-cars pequenas, grandes, independentes e até familiares em Cabo Verde.
        </div>
                <div className='quadro_conteudo_dir'>
          <p className='font-racv'> 
            <img className='logo-lupa' src={lupa} alt="RACV Logo"  />
             Pesquisas em varias ilhas  
            </p>
            <br/>
            Maiora das empresas de aluguer de viaturas Cabo Verde num só lugar.
        </div>
 
         </section>
          </section>

          <section className='ilhas' id="ilhas">
              <div className='titulo_ilhas'>
                  <h1> Todas as ilhas </h1>         
              </div>
              <picture className='fotos-islands'>
                  <div>
                   </div>
                  <div className='ilhas01'>
                      <img src={santoantao} alt=""/> 
                      <h2> Santo Antao </h2>
                  </div>
                  <div className='ilhas01'>
                      <img src={soncente} alt=""/> 
                      <h2> Sao Vicente </h2>
                  </div>
                  <div className='ilhas01'>
                      <img src={sal} alt=""/> 
                      <h2> Sal </h2>
                  </div>
                  <div className='ilhas01'>
                      <img src={santiago} alt=""/> 
                      <h2> Brava </h2>

                  </div>
                  <div>
                   </div>
               </picture>
          </section>
          <section className='ilhas'>
              <div className='titulo_ilhas'>
                  <h1> Modelos Presentes </h1>         
              </div>
              <picture className='fotos-islands'>
                  <div className='ilhas01'>
                      <img src={audi} alt=""/> 
                  </div>
                  <div className='ilhas01'>
                      <img src={ford} alt=""/> 
                  </div>
                  <div className='ilhas01'>
                      <img  src={hundai} alt=""/> 
                  </div>
                  <div className='ilhas01'>
                      <img   src={renault} alt=""/> 
                   </div>
      
              </picture>
          </section>
      <footer>
        <h1>Criado por Rui Fortes</h1>
      </footer>
 
      </main>  
 
      
     
  );
  }