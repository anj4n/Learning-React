import { useEffect, useState } from "react";


function useEffect() {

  const[num ,setNum]=useState(0)
  const [num2 , setNum2] = useState(0)


  useEffect(function(){
    console.log("useeffect is running")
  },[])


  return(
    <div>
      <h1>value of num 1 :{num} </h1>
      <h1>value of num 2 :{num2} </h1>
      <button onClick={()=>{
         setNum(num+1);
         setNum2(num2+10)
        }}>action </button>
    </div>
   
  
  
   
  );
  

 
   
  
}

export default useEffect;
