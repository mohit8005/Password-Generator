import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {

  const [length, setLength] = useState(10)
  const [isNumberAllowed,setIsNumberAllowed] = useState(false)
  const [isCharAllowed,setIsCharAllowed] = useState(false)
  const [password , setPassword] = useState("")

  //useRef

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=>{

    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if(isNumberAllowed) str += "0123456789"
    if(isCharAllowed) str+= "~`!@#$%^&*()_+{}[]''"

    for (let i = 0; i < length; i++) {
      
      let charIndex = Math.floor(Math.random() * str.length + 1)
       pass += str.charAt(charIndex)
      
    }

    setPassword(pass)

  },[length,isNumberAllowed,isCharAllowed])

  const copyPasswordToOurClipboard =  useCallback(()=>{
    
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,6)
    window.navigator.clipboard.writeText(password)

  },[password])

  useEffect(()=>{

    passwordGenerator()

  },[length,isNumberAllowed,isCharAllowed,passwordGenerator])

  

  return(
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-xl my-8 px-4 py-3 text-orange-400 bg-gray-500">
        <h1 className="text-2xl text-center text-white my-3">Password Generator</h1>
        <div className="flex rounded-xl shadow-md overflow-hidden mb-4">
          <input 
          type="text"
          value={password}
          className="outline-none w-full py-1 px-4"
          placeholder="Password"
          readOnly
          style={{backgroundColor: "white"}}
          ref={passwordRef}
           />

           <button
           className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
           onClick={copyPasswordToOurClipboard}
           >Copy</button>
        </div>

        <div className="flex text-sm  gap-x-2">
          <div className="flex items-center gap-x-1">

            <input 
            type="range" 
            min={10}
            max={80}
            value={length}
            className="cursor-pointer"
            onChange={(e)=>{
              setLength(e.target.value)
            }}
            />
            <label htmlFor="">Length : {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            
            <input 
            type="checkbox"
            id="numInput"
            name=""
            defaultChecked={isNumberAllowed}
            // onChange={()=>{
            //   setIsNumberAllowed(true)
            // }}

            onChange={()=>{
              setIsNumberAllowed((prev) => !prev)
            }}
            />
            <label htmlFor="numInput">Numbers</label>

          </div>

          <div className="flex items-center gap-x-1">
            
            <input 
            type="checkbox"
            id="charInput"
            name=""
            defaultChecked={isCharAllowed}
            // onChange={()=>{
            //   setIsCharAllowed(true)
            // }}

            onChange={()=>{
              setIsCharAllowed((prev) => !prev)
            }}
            />
            <label htmlFor="charInput">Characters</label>

          </div>
        </div>
      </div>
    </>
  );

}


export default App;
