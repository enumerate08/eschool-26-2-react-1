import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Container from './components/Container'
import Card from './components/Card'
import BookOrder from './components/BookOrder' 
import CardsControlled from './components/CardsControlled'
import CardsUncontrolled from './components/CardsUncontrolled'
import Timer from './components/Timer'
import Quotes from './components/Quotes'

function App() {
  return (
    <div>
      <Header/>
      <div className = "block">
      <Container/>
        <div className = "card">
          <Card
            title = "Котямбусы"
            description = "Существа, поработившие мир"
            bgColor = "pink"
            >
            <p>Пушистые, когтистые. Умеют высоко прыгать и мурлыкать.</p>
          </Card>
          <Card
            title = "Собакены"
            description = "Недопонятые гении"
            bgColor = "green"
            >
            <p>Преданные, волосатые, бегают на четвереньках.</p>
          </Card>
          <Card
            title = "Хомячки"
            description = "Лауреаты премии Дарвина"
            bgColor = "yellow"
            >
            <p>Съел магнитик, побежал, приклеился пузом к холодильнику и был таков.</p>
          </Card>
          <Card
            title = "Ящерки"
            description = "Домашние рептилоиды"
            bgColor = "red"
            >
            <p>Сидит в аквариуме или что там у них и наблюдает за каждым твоим действием.</p>
          </Card>
          <Card
            title = "Кролики"
            description = "Агрессивные пушистики"
            bgColor = "blue"
            >
            <p>Сейчас ты его гладишь, а через минуту он прописывает тебе двоечку.</p>
          </Card>
          <Card
            title = "Попугайчики"
            description = "Милые чирикалки"
            bgColor = "violet"
            >
          </Card>
        </div>
      </div>
      <div className="block">
        <BookOrder/>
      </div>
      <div className="block">
        <CardsControlled/>
      </div>
      <div className="block">
        <CardsUncontrolled/>
      </div>
      <div className="block">
        <Timer/>
      </div>
      <div className="block">
        <Quotes/>
      </div>
    </div>

  )
}

export default App
