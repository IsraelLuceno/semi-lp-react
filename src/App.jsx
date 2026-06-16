import './App.css'
import { useState } from 'react'

function App() {
  const [nome, setNome] = useState("")
  const [assunto, setAssunto] = useState("")
  
  const navTo = (id) => {
    const element = document.getElementById(id)

    if(element){
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const enviar = () => {
    const mensagem = `Gostaria de entrar em contato! \n\nNome: ${nome} \nAssunto ${assunto}`
    const msg = encodeURIComponent(mensagem)
    window.open(`https://wa.me/*************?text=${msg}`)
  }

  return (
    <>
    <h1> class</h1>
      <nav>
        <span className="navItem" onClick={() => navTo('s1')}>
            <img src="./home.png" alt="Home"/>
            <p className="navWords">Home</p>
        </span>
        <span className="navItem" onClick={() => navTo('s3')}>
            <img src="./box.png" alt="Products"/>
            <p className="navWords">Cards</p>
        </span>
        <span className="navItem" onClick={() => navTo('s4')}>
            <img src="./png-clipart-play-icon-video-player-information-play-icon-miscellaneous-angle-thumbnail.png" alt="Vídeo"/>
            <p className="navWords">Vídeos</p>
        </span>
        <span className="navItem" onClick={() => navTo('s5')}>
            <img src="./mobile.png" alt="Contacts"/>
            <p className="navWords">Contacts</p>
        </span>
    </nav>
    <main>
        <section id="s1" className="s1">
            <h1>CS2</h1>
            <h2>Aprenda a ajudar o seu time e fazer as granadas certas!</h2>
        </section>
        
            <h3>Saiba como funciona as suas Granadas</h3>
        <section id="s3" className="s3">
            <div className="card">
                <img src="./smoke.webp" alt=""/>
                <div className="textcard">
                    <h3>Smoke</h3>
                    <p>Usada para impedir que o inimigo tenha visão de determinado local!</p>
                </div>
            </div>

            <div className="card">
                <img src="./molo.webp" alt=""/>
                <div className="textcard">
                    <h3>Molotov</h3>
                    <p>Usado para atrasar a passagem do inimigo em determinado local!</p>
                </div>
            </div>

            <div className="card">
                <img src="./flash.webp" alt=""/>
                <div className="textcard">
                    <h3>Flash</h3>
                    <p>Usado para tirar a visão do inimigo!</p>
                </div>
            </div>

            <div className="card">
                <img src="./grenade.webp" alt=""/>
                <div className="textcard">
                    <h3>Granada</h3>
                    <p>Usado para causar dano no inimigo!</p>
                </div>
            </div>

        </section>

        <section id="s4" className="s4">
           <iframe className="video" src="https://www.youtube.com/watch?v=bE9I3tl6ahU" title="YouTube video player"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </section>
        <section id="s5" className="s5">
            <div className="formulario">
                <label htmlFor="nome">Nome:</label>
                <input type="text" id="nome" placeholder="Insira seu nome" value={nome} onChange={(event) => setNome(event.target.value)} />
                <label htmlFor="assunto">Assunto</label>
                <textarea id="assunto" placeholder="Insira sua mensagem" value={assunto} onChange={(event) => setAssunto(event.target.value)}></textarea>
                <button onClick={enviar}>ENVIAR</button>
            </div>
        </section>
    </main>
    <footer>
        <a href="https://facebook.com" target="_blank">
            <img width="40px" src="./facebook icon.png" alt="Facebook" />
        </a>
        <a href="https://instagram.com" target="_blank">
            <img width="40px" src="./insta.avif" alt="instagram" />
        </a>
        <a href="https://linkedin.com" target="_blank">
            <img width="40px" src="./linkedin-png.webp" alt="Linkedin" />
        </a>
        <a href="https://github.com" target="_blank">
            <img width="40px" src="./github.png" alt="github" />
        </a>

    </footer>
    </>
  )
}

export default App