import { Navigate, Outlet } from 'react-router-dom'

function ProtectedLayout() {

  // const token = localStorage.getItem('token');
  // const user = localStorage.getItem('user')

  // // navigate("/",{replace : true})

  // if(user && token){
  //   return <Navigate to="/" replace />
  // }else{
    return <Outlet />
  // }


}

export default ProtectedLayout