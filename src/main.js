import React, { useCallback, useEffect, useState } from "react";
import ReactDOM from "react-dom/client"

// Password: ABDBHJDVB , setPassword("ABDBHJDVB")
// length:19 , setLength(19)
// numberChanged = false , setnumberChanged(true)
// charChanged = true , setcharChanged(true)

function PasswordGenerator(){

   const [Password, setPassword] = useState("");
   const [length ,setLength] = useState(10);
   const [numberChanged, setnumberChanged] = useState(false);
   const [charChanged, setcharChanged] = useState(false);
   

   const generatepassword = useCallback(()=>{

      let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if(numberChanged)
         str+="0123456789"
      if(charChanged)
         str+="+-)(*&^%$#@!~`{}";

      let pass = ""
      
      for(let i=0;i<length;i++){
            pass+= str[Math.floor(Math.random()*str.length)]
      }
      
      setPassword(pass);

   },[length,charChanged,numberChanged]);
   




  useEffect(()=>{
     generatepassword();
  },[generatepassword])     //[length,charChanged,numberChanged]      ---here, you can also write this in dependency array.


   return(
      <>
        <h1 className="heading">Password Generator</h1>
        <div className="password-display" title={Password}>
         {Password}
         </div>
        <div className="second">
         <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}></input>
         <label>Length({length})</label>

         <div className="checkbox-container">
            <input type="checkbox" id="numberCheckbox" defaultChecked={numberChanged} onChange={() => setnumberChanged(!numberChanged)}/>
            <div className="custom-checkbox"></div>
            <label htmlFor="numberCheckbox">Number</label>
         </div>

         <div className="checkbox-container">
            <input type="checkbox" id="charCheckbox" defaultChecked={charChanged} onChange={() => setcharChanged(!charChanged)} />
            <div className="custom-checkbox"></div>
            <label htmlFor="charCheckbox">Character</label>
        </div>
        </div>
      </>
   )
}



ReactDOM.createRoot(document.getElementById('root')).render(<PasswordGenerator/>);