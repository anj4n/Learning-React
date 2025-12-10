function Listitem(){
const fruits = [ 

   { name :"appele" , id :1 , calories :20},
    { name : "mango" , id :2 , calories :10},
    { name : "pineapple" , id :3 , calories : 20}

];

const listitem = fruits.map(fruit =>
  <li key = {fruit.id}>
    {fruit.name}: {fruit.calories}
    
  </li>)

  return(<ul>{listitem}</ul>)
}

export default Listitem;