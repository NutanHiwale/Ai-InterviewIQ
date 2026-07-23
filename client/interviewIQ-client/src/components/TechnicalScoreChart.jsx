import React from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function TechnicalScoreChart() {

    const data = [
        {
            interview : `Interview 1`,
            technicalScore : 3,
            date : '3 June'
        },
        {
            interview : `Interview 2`,
            technicalScore : 5,
            date : '5 June'
        },
        {
            interview : `Interview 3`,
            technicalScore : 6,
            date : '8 June'
        },
        {
            interview : `Interview 4`,
            technicalScore : 8,
            date : '10 June'
        },
        {
            interview : `Interview 5`,
            technicalScore : 10,
            date : '14 June'
        },
    ]
  return (
    <div className='p-8'>
        {/* <ResponsiveContainer width="100%" aspect={1.618} maxHeight={500}> */}
            <LineChart 
                style={{width: '100%', maxWidth: '30vw', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                responsive
                data={data}
                margin={{
                    top: 5,
                    right: 0,
                    left: 0,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="date" />

                <YAxis width="auto"
                    domain={[0,10]}
                    // ticks={[0,2,4,6,8,10,12]}
                />

                <Tooltip />
                <Legend /> 
                <Line 
                    type="monotone"
                    dataKey="technicalScore"
                    activeDot={{r:5}}
                />

            </LineChart>
        {/* </ResponsiveContainer> */}
    </div>
  )
}

export default TechnicalScoreChart