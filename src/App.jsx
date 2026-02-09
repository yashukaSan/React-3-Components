import { useState } from 'react'
import { Game2 } from './Game2.jsx'
import { Game1 } from './Game1.jsx'

import { Game4 } from './Game4.jsx'
import './App.css'
function App() {

  const [game1, setGame1] = useState(0);
  const [game2, setGame2] = useState(0);
  
  const [game4, setGame4] = useState(0);

  function handleGame1(){
    if(game2===1){setGame2(0);}
    
    if(game4===1){setGame4(0);}
    setGame1(1);
  }

  function handleGame2(){
    if(game1===1){setGame1(0);}
   
    if(game4===1){setGame4(0);}
    setGame2(1);
  }

  

  function handleGame4(){
    if(game2===1){setGame2(0);}
    if(game1===1){setGame1(0);}
    setGame4(1);
  }

  const handleExitScreens =() =>{
    setGame1(0);
    setGame2(0);
    setGame4(0);
  }

  return (
    <>
      <button onClick={handleExitScreens} className="h-400 w-[60vh] relative transform rotate-[270deg] left-[-32vh] top-[75.5vh]  bg-yellow-100 px-5 py-2">CLEAR SCREEN</button>
      <div className="Head">
        <fieldset className="sm:bg-[#afafaf] sm:text-cyan-900 px-3 py-4 lg:bg-pink-300 grid grid-cols-2 gap-4">
          <label htmlFor="name-input">What is your Name: </label>
          <input id="name-input" className= "focus:border-red-600 focus:border-4 text-center bg-green-500 text-black " type="text"/>
          <label htmlFor="age-input">Enter Your Age: </label>
          <input id="age-input" className="bg-green-600 text-center text-black" type="number" />
          <label htmlFor="gender-input">Your Gender: </label>
          <select id="gender-input">
            <option value="0">Select One</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </fieldset>
        <hr className="border-black border-8 my-5 w-[100vw] rounded"/>
        <section className="grid grid-cols-2 gap-8">
          <button onClick={handleGame1} className="bg-[#303030] text-[#4fef50]">Game 1</button>
          <button onClick={handleGame2} className="text-green-200 py-2 bg-blue-600">Game 2</button>
          <button onClick={handleGame4} className="bg-pink-800 py-2 text-white hover:transform hover:translate-x-1 hover:translate-y-2">Game 3</button>
        </section>
        <div className="bg-white w-400 h-[60vh] m-4 overflow-auto">
          {game1?<Game1 />: ''}
          {game2?<Game2 />: ''}
          {game4?<Game4 />: ''}
          
        </div>
      </div>
      
    </>
  )
}

export default App
