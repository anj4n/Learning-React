
function Welcome({username , islogedin}){
    
        if(islogedin){
            return <h2>welcome {username}</h2>;

        }
          else{
          return<h2>please login</h2>;
          }
    

        
    

}
export default Welcome;