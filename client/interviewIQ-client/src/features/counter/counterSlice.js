// // k
// //d
// import { createSlice } from "@reduxjs/toolkit"

// const initialState = {
//     count = 0
// }

// const counterSlice = createSlice({
//     name : "counter",
//     initialState,

//     reducers : {
//         increment(state){
//             state.count++   //behind the scene return {...state,count:state.count+1}
//         },
//         decrement(state){
//             state.count--
//         },
//         addCustomValue(state){
//             state.count
//         }
//     }
// })

// console.log(counterSlice,'counter slice');
// export const {increment,decrement,addCustomValue} = counterSlice.actions
// export default counterSlice.reducer;