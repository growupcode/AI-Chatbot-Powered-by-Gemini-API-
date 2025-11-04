import React, { createContext, useState } from 'react'
import run from '../gemini';
export const datacontext=createContext()

function UserContext ({children}) {
    let [speaking,setSpeaking]=useState(false)
    let [prompt, setPrompt]  = useState("listening...")
    let [response,setResponse] =useState(false)

    function speak(text){
     let text_speak=new SpeechSynthesisUtterance(text)
     text_speak.volume=1;
     text_speak.rate=1;
     text_speak.pitch=1;
     text_speak.lang="hi-GB"
     window.speechSynthesis.speak(text_speak)
    }
    async function aiResponse(prompt){
      let text=await run(prompt)
      let newText=text.split("**") && text.split("*") && text.replace("google", "Ali Hassan") && text.replace("Google", "Ali Hassan")
      setPrompt(newText)
      speak(newText)
      setResponse(true)
      setTimeout(()=>{
      setSpeaking(false)
      },6000)
      
    }
    let speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
    let recognition=new speechRecognition()
    recognition.onresult=(e)=>{
        let currentIndex=e.resultIndex
        let transcript=e.results[currentIndex][0].transcript
        setPrompt(transcript)
        takeCommand(transcript.toLowerCase())
        
    }
        function takeCommand(command){
            if(command.includes("open")&& command.includes("youtube")){
                window.open("https://www.youtube.com/", "_blank")
                  speak("opening youtube...")
                  setResponse(true)
                  setPrompt("opening youtube...")
                  setTimeout(()=>{
                    setSpeaking(false)
                    },6000)    
            } else if(command.includes("open")&& command.includes("google")){
                window.open("https://www.google.com/webhp?authuser=1", "_blank")
                  speak("opening google...")
                  setResponse(true)
                  setPrompt("opening google...")
                  setTimeout(()=>{
                    setSpeaking(false)
                    },6000)    
            } else if(command.includes("open")&& command.includes("instagram")){
                window.open("https://www.instagram.com/", "_blank")
                  speak("opening instagram...")
                  setResponse(true)
                  setPrompt("opening instagram...")
                  setTimeout(()=>{
                    setSpeaking(false)
                    },6000)    
            } else if(command.includes("open")&& command.includes("tiktok")){
                window.open("https://www.tiktok.com/", "_blank")
                  speak("opening tiktok...")
                  setResponse(true)
                  setPrompt("opening tiktok...")
                  setTimeout(()=>{
                    setSpeaking(false)
                    },6000)    
                  }    
            else {
                aiResponse(command)
            }
        }


    let value={
    recognition,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    response,
    setResponse
    }
  return (
    <div>
    <datacontext.Provider value={value}>
      {children}
      </datacontext.Provider>
    </div>
  )
}

export default UserContext
