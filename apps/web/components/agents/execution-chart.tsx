"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


const data = [
  {
    time: "09:00",
    executions: 20,
  },
  {
    time: "10:00",
    executions: 45,
  },
  {
    time: "11:00",
    executions: 70,
  },
  {
    time: "12:00",
    executions: 52,
  },
  {
    time: "13:00",
    executions: 90,
  },
];


export function ExecutionChart(){

return (

<div
className="
rounded-xl
border
border-slate-800
bg-slate-900
p-6
"
>

<h2 className="mb-5 text-lg font-semibold">
Agent Execution Activity
</h2>


<div className="h-72">

<ResponsiveContainer width="100%" height="100%">

<LineChart data={data}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="time"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="executions"
stroke="#22d3ee"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</div>


</div>

)

}