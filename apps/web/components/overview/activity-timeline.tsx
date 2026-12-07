"use client";

import {
  BrainCircuit,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

const activities = [
  {
    agent: "Research Agent",
    event: "Analyzing uploaded business documents",
    status: "running",
    time: "Just now",
  },
  {
    agent: "RAG Agent",
    event: "Retrieved knowledge from vector database",
    status: "completed",
    time: "2 minutes ago",
  },
  {
    agent: "Analytics Agent",
    event: "Generated revenue insights report",
    status: "completed",
    time: "5 minutes ago",
  },
  {
    agent: "Decision Agent",
    event: "Waiting for human approval",
    status: "warning",
    time: "8 minutes ago",
  },
];


function StatusIcon({status}: {status:string}) {

  if(status === "running"){
    return (
      <Loader2 className="h-5 w-5 animate-spin text-cyan-400"/>
    );
  }

  if(status === "warning"){
    return (
      <AlertCircle className="h-5 w-5 text-yellow-400"/>
    );
  }


  return (
    <CheckCircle2 className="h-5 w-5 text-emerald-400"/>
  );
}



export function ActivityTimeline(){

return (

<div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

<div className="mb-6 flex items-center gap-3">

<div className="rounded-lg bg-slate-800 p-2">
<BrainCircuit className="h-5 w-5 text-cyan-400"/>
</div>


<div>
<h2 className="text-lg font-semibold">
AI Activity Timeline
</h2>

<p className="text-sm text-slate-400">
Live autonomous agent operations
</p>

</div>

</div>


<div className="space-y-5">

{
activities.map((item,index)=>(

<div
key={index}
className="relative flex gap-4"
>


<div className="mt-1">
<StatusIcon status={item.status}/>
</div>



<div className="flex-1 border-b border-slate-800 pb-4">


<div className="flex justify-between">

<h3 className="font-medium text-slate-200">
{item.agent}
</h3>

<span className="text-xs text-slate-500">
{item.time}
</span>

</div>


<p className="mt-1 text-sm text-slate-400">
{item.event}
</p>


</div>


</div>

))

}

</div>

</div>

);

}