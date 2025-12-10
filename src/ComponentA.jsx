import { createContext, useState } from "react";
export const userContext = createContext();
import ComponentB from "./ComponentB";


function ComponentA(){
    const [user, Setuser] =useState("anjan")


    return(
        <>
        <div className="CompA" style={{backgroundColor:"red"}}>

          <userContext.Provider value={user}>
             <h1 className="Ah1">hello {user} </h1>
          </userContext.Provider >    

            <button className="Abutton">submit</button>
            <input type="text" className="Atext" ></input>
            <ComponentB user={user}/>

        </div>
        </>
    )



}
export default ComponentA;