
function ComponentB({user}){
    return(
        <>
        <div className="CompB">
            <h1 className="Bh1">hello {user}</h1>
            <button className="Bbutton">submit</button>
            <input type="text" className="Btext" ></input>

        </div>
        </>
    )



}
export default ComponentB;