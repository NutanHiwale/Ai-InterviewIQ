import { useEffect, useState } from "react";

export function useTimer(totalSeconds)
{
    const [timer,setTimer] = useState(totalSeconds)

    useEffect(()=>{
        const interval = setInterval(()=>{
            setTimer((prev)=>{
                if(prev <= 0 ) return 0;
               return prev - 1;
            })
        },1000)

         if(timer <= 0){
        clearInterval(interval);
    }
    return ()=> clearInterval(interval)

    },[])

    return timer;

}
//create a custom hoo for Debuncing