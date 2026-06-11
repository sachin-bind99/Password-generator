import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length,setLength] = useState(8)
  const [numbers,setNumbers] = useState(false)
  const [charecters,setCharecters] = useState(false)
  const [password,setPassword] =useState("")
  const passwordRef=useRef(null)
  const [copied, setCopied] = useState(false)/////////

  const passwordGenerator=useCallback(()=>{
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numbers){
      str+="0123456789"
    }
    if(charecters){
      str+="!@#$%^&*()_+-={}[]|?/"
    }
    let pass=""
    for(let i=0;i<length;i++){
      let indx=Math.floor(Math.random()*str.length)
      pass+=str.charAt(indx)
    }
    setPassword(pass)
  },[length,numbers,charecters])

  const copyPasswordToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2000)

  },[password])

  useEffect(()=>{passwordGenerator()},[passwordGenerator])
  const color = "bg-gray-700"
  return (
    <div className="w-full h-screen bg-gray-900 flex justify-center items-center">

  <div className={`w-[500px] p-8 rounded-3xl shadow-2xl backdrop-blur-lg ${color}`}>

    {/* Heading */}
    <div className="flex justify-center mb-6">

      <div className="bg-black/30 px-6 py-3 rounded-2xl text-white text-3xl font-bold shadow-lg">
        Password Generator
      </div>

    </div>

    {/* Input Part */}
    <div className="flex flex-col items-center gap-6">

      {/* Input + Button */}
      <div className="flex gap-4 w-full">

        <input
          type="text"
          placeholder="Generate Password"
          value={password}
          ref={passwordRef}
          className="flex-1 px-4 py-3 outline-none rounded-xl text-lg"
        />

        <button className="text-white px-5 py-3 rounded-xl bg-blue-500 hover:scale-105 duration-200" onClick={copyPasswordToClipboard}>
          {copied ? "✓ Copied" : "Copy"}
        </button>

      </div>

      {/* Options */}
      <div className="justify-between w-full text-white text-lg">

        <div className='gap-2 flex w-full'>
          <input 
          type="range"
          min={8}
          max={100}
          value={length}
          className='cursor-pointer accent-gray-200 w-full mr-5'
          onChange={(e)=>setLength(Number(e.target.value))}
           />
           <label>Length: ({length})</label>
        </div>

        <div className='flex w-full gap-10'>
        <div>
          <input 
          type="checkbox"
          checked={numbers}
          id='numberInput'
          className='mr-3'
          onChange={()=>setNumbers((prev)=>!prev)}
           />
           <label htmlFor="numberInput">Numbers</label> 
        </div>

        <div>
          <input 
          type="checkbox"
          checked={charecters}
          id='charectersInput'
          className='mr-3'
          onChange={()=>setCharecters((prev)=>!prev)}
           />
           <label htmlFor="charectersInput">Special Charecers</label>
        </div>
        </div>

      </div>

    </div>

  </div>

</div>
  )
}

export default App
