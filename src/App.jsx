
import './App.css'
import Command from './command'
import image from './assets/angular.png'
import html from './assets/html.png'
import css from './assets/css.png'
import js from './assets/js.png'
import react from './assets/react1.jpg'
import Technology from './technology'



function App() {

  return (
    <>
    <img src='image'/>
      <Technology images={angular} tech="ANGLULAR" desc="A TypeScript-based framework developed by Google."/>
      <Technology images={html} tech="HTML" desc="The skeleton of every webpage"/>
      <Technology images={css} tech="CSS" desc="The stylist of the webpage."/>
      <Technology images={js} tech="JAVASCRIPT" desc="The brain of the webpage."/>
      <Technology images={react} tech="REACT" desc="A JavaScript library developed by Meta (Facebook)."/>

    </>
  )
}

export default App
