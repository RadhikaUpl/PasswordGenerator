import { useCallback, useState ,useEffect,useRef} from 'react'



function App() {
  
  const[length , setLength]=useState(8);
  const[charAllowed,setCharAllowed]=useState(false);
  const[numAllowed,setNumAllowed]=useState(false);
  const[password,setPassword]=useState("");

  const PasswordGenerator=useCallback(()=>
  {
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass="";

    if(numAllowed)
    {
      str+="0123456789";
    }
    if(charAllowed)
    {
      str+="`~!@#$%^&*([{";
    }
    for(let i=1;i<=length;i++)
    {
       let char=Math.floor(Math.random()*str.length+1);
       pass+=str.charAt(char);
    }
   
    setPassword(pass);
    
  },[length,charAllowed,numAllowed,setPassword]);

  const PasswordRef=useRef(null);

  const copyToClipBoard=useCallback(()=>
  {
    PasswordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])
  useEffect(()=>
  {
    PasswordGenerator();
  },[length,charAllowed,numAllowed]);

  return (
    
    
     <div className='w-full max-w-xl mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
       <h1 className="text-xl text-white text-center mb-4">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white text-orange-500">
        <input type="text" 
        value={password}
        placeholder="Password"
        className="outline-none w-full py-1 px-3" 
        readOnly 
        ref={PasswordRef}/>
        <button className="px-4 py-2 text-white" style={{backgroundColor:"#007BFF"}} onClick={copyToClipBoard}>Copy</button>
      </div>
      <div className="flex text-lg gap-x-4">
      <div className="flex item-center gap-x-1 ">
          <input type="range"
          min={6}
          max={100}
          vaue={length}
          className="cursor-pointer"
          onChange={(e)=>{setLength(e.target.value)}}/>
          <label>Length :{length}</label>
      </div>
      <div className="flex item-center gap-x-1 ">
         <input type="checkbox" 
         defaultChecked={numAllowed}
         id="numInput"
         onChange={()=>
         {
          setNumAllowed((prev)=>!prev);
         }
         }
          />
          <label>Number</label>
      </div>
       <div className="flex item-center gap-x-1 ">
         <input type="checkbox" 
         defaultChecked={charAllowed}
         id="charInput"
        onChange={()=>
        {
          setCharAllowed((prev)=>!prev);
        }
        }/>
          <label>Character</label>
      </div>
      </div>
     </div>
    
  )
}

export default App
