import React, { useContext } from 'react'
// import { lazy, Suspense } from 'react'
import TechnicalScoreChart from '../components/TechnicalScoreChart'
import SkillsChart from '../components/SkillsChart'

import InterviewHistoryTable from '../components/InterviewHistoryTable'
import { useTimer } from '../../hooks/customtimer'
import { UserProvider } from '../components/ContextProvider'

// const TechnicalScoreChart = lazy(()=>import('../components/TechnicalScoreChart'))
// const SkillsChart =  lazy(()=>import('../components/SkillsChart'))
function Dashboard() {
  const timer = useTimer(10)

 const {userDetails} = useContext(UserProvider)

  return (

    
    // <ErrorBoundary fallbackRender={({error,resetErrorBoundary})=>(
    //   <div role="alert">
    //     <p>Something Went Wrong:</p>
    //     <pre>{getErrorMessage(error)}</pre>
    //     <button onClick={resetErrorBoundary}>
    //       Try again</button>
    //   </div>
    // )}
    //   onError={(error,info)=>{

    //   }}
    //   onReset={()=>{
        
    //   }}
      
    // >

    
    <div className='h-screen flex flex-col justify-between'>

      {/* <h1>Welcome Back {user.name}</h1> */}
       <div>
         <h1 className='text-3xl font-bold'>Welcome Back {userDetails.name}</h1>
        </div>
        <br/>
        <div>
          <p className="text-2xl font-style: italic ">Ready for your next interview?</p>
        </div>
        <br/>

        <div className="p-8 mt-4 flex justify-center gap-6 ">
          <div className='h-50 w-50 rounded-xl shadow-xl/30 bg-linear-to-bl from-violet-500 to-fuchsia-500 text-center text-white items-center justify-center'>Interview Attended</div> 
          <div className='h-50 w-50 rounded-xl shadow-xl/30 bg-linear-to-bl from-violet-500 to-fuchsia-500 text-center text-white'>Avg Score</div>
          <div className='h-50 w-50 rounded-xl shadow-xl/30 bg-linear-to-bl from-violet-500 to-fuchsia-500 text-center text-white'>Best</div>
          <div className='h-50 w-50 rounded-xl shadow-xl/30 bg-linear-to-bl from-violet-500 to-fuchsia-500 text-center text-white'>Streak</div>

        </div>

        <br/>
        <div className='flex border-2 h-full'>
          {/* <Suspense fallback={<h1>Loading...</h1>}> */}
            <TechnicalScoreChart />
            <SkillsChart />
          {/* </Suspense> */}
            
          
            
        </div>

        <div className='border-2 h-full'>
            <InterviewHistoryTable />
            {timer}
        </div>
        
    </div>

    /* </ErrorBoundary> */
  )
}

export default Dashboard