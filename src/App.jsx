import React, { useContext } from 'react'
import './App.css'
import va from './assets/ai.png'
import { CiMicrophoneOn } from "react-icons/ci";
import { datacontext } from './context/UserContext';
import speak from './assets/speak.gif'
import aigif from './assets/aiVoice.gif'
const App = () => {
  let {recognition,speaking,setSpeaking,prompt,response,setPrompt,setResponse} = useContext(datacontext)


  return (
    <div className='main'>
      <img src={va} alt="" id='USH' />
      <span>I'm AI 2.0,Your Advanced Virtual Assistant</span>
      {!speaking?
        <button onClick={() => {
          setPrompt("listening...")
        setSpeaking(true)
        setResponse(false)
        recognition.start()
        }}>Click here <CiMicrophoneOn /> </button>
        :
        <div className='response'>
          {!response?<img src={speak} alt="" id='speak' />
          :<img src={aigif} alt="" id='aigif' />}
          <p>{prompt}</p>
        </div>
    
    
    }

    </div>
  )
}

export default App

