import ppic from './assets/logo.jpg'

function Card(props){
    return(
        <div className='container'>
            <img src={ppic} alt="pp" className='image'></img>
            <h2 className='title'>Real Madrid CF </h2>
            <p className='desc'>Name:{props.name}</p>
            <p>Goals:{props.Goal}</p>
            
        
        </div>
    );
}
export default Card