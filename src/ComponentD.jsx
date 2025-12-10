import React, { useContext } from "react";
import { userContext } from "./ComponentA";

function ComponentD(){

    const user = useContext(userContext);
    return(
        <>
        <div className="CompD">
            <h1 className="Dh1">bye{user}</h1>
            <button className="Dbutton">submit</button>
            <input type="text" className="Dtext" ></input>

        </div>
        </>
    )



}
export default ComponentD;