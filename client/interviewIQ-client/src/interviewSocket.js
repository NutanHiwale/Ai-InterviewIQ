import {io} from 'socket.io-client';

const socket = io(`https://ai-interviewiq-server.onrender.com`,{
    autoConnect : false,
    auth : {token : localStorage.getItem('token')}
})
export default socket;