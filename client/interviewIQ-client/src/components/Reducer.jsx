// import axios from "axios";
// import { useEffect, useReducer } from "react";
// import { initialState } from "recharts/types/state/tooltipSlice";

// function Reducer(){
//     /*

//     const [state,dispatch] = useReducer(reducer,initialState)

//     const STAGES = {FETCH_START : "stage start", FETCH_SUCCESSFULL : "stage successfull", FETCH_FAILED : "stage faileD"}


//     const initialState = {
//         user : [],
//         isLoading : false,
//         err : null
//     }


//     function reducer(state,action){
//         switch(action.stage){
//             case STAGES.FETCH_START : return {...state,isLoding : true};
            
//             case STAGES.FETCH_SUCCESSFULL : return {...state, isLoading : false, users : action.payload}

//             case STAGES.FETCH_FAILED :  return {...state,isLoading : false};


//             default : return state;
//         }
//     }

//     async function getUsers(){

//         dispatch({stage : STAGES.FETCH_START})
//         try{
//             setTimeout(async()=>{
//                 const users = await axios.get(`http://dummyjson.com/users`)
//                 const userData = users.data.users
//                 console.log(userData,'user data')

//                 dispatch({stage : STAGES.FETCH_SUCCESSFULL, payload : userData})
//             },2000)
//         }catch(err){
//             console.log(err,'err');
//         }
//     }

//     useEffect(()=>{
//         getUsers();
//     })
//     */



//     /*
//     1.Create a reducer for cart items
//     2.Initial state is {
//         totalItems : [{name: "watch",price : "5000"}]
//     }
    
//     */

//     const allProducts = [{id:1, name: "phone", price: "90000"},{id:2,name:"watch",price:"10000"}]

//     const initialCartItems = {
//         products : [],
//         totalPrice : 0
//     }

//     function cartItemReducer(state,action){
//         switch (action.type){
//             case "AddItem" : return {...state,products : [...state.products,action.payload],totalPrice : state.totalPrice + action.payload}
   
//            default: return state

//         }
//     }

//     const [cartItemState,cartItemdispatch] = useReducer(cartItemReducer,initialCartItems)


//     return <div className="flex gap-5">
//         {allProducts.map((product)=>{
//             return <div>
//                 <div>
//                     {product.name} : {product.price}
//                 </div>

//                 <button onClick={()=>{}}>

//                 </button>
//             </div>
//         })}

//     </div>
// }



// export default Reducer;