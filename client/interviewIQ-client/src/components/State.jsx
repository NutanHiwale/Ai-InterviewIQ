// import axios from "axios";
// import { useEffect, useState } from "react";

// function State(){
//     const [users,setUsers] = useState([]);
//     const [isLoading,setIsLoading] = useState([false]);

//     async function getUsers(){
//         setIsLoading(true);

//         try{
//             setTimeout(async()=>{
//                 const users = await axios.get(`http://dummyjson.com/users`);
//                 console.log(users,'users data')

//                 setUsers(users.data.users);
//                 setIsLoading(false);
//             },3000)
//         }catch(err){
//             setIsLoading(false)
//         }
//     }
//     console.log(isLoading,'is loading');
//     console.log(users,'users');


//     useEffect(()=>{
//         getUsers();
//     },[])

// return <div>
//     {isLoading && <p>Loding...</p>}

//      <ol>
//             {users.map((user)=>{
//                 return <li>{user.firstName}</li>
//             })}
//         </ol>
// </div>
// }



// export default State;