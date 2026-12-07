type Agent = {
  name: string;
  role: string;
  status: string;
  tasks: string;
  runs: string;
  success: string;
};


export function AgentCard({agent}: {agent: Agent}) {

return (

<div className="
rounded-xl
border
border-slate-800
bg-slate-900
p-6
shadow-lg
hover:border-cyan-500
transition
">

<div className="flex justify-between">

<h2 className="font-semibold text-lg">
🤖 {agent.name}
</h2>


<div className="flex items-center gap-2">

<span
className={`
h-2.5
w-2.5
rounded-full
animate-pulse
${
agent.status === "Processing"
? "bg-yellow-400"
: "bg-emerald-400"
}
`}
/>

<span
className={`
text-xs
rounded-full
px-3
py-1
${
agent.status === "Processing"
?
"bg-yellow-500/20 text-yellow-400"
:
"bg-emerald-500/20 text-emerald-400"
}
`}
>
{agent.status}
</span>

</div>

</div>


<p className="mt-3 text-sm text-slate-400">
{agent.role}
</p>


<div className="mt-6 space-y-2 text-sm">

<div>
<span className="text-slate-500">
Current Task:
</span>

{" "}
{agent.tasks}
</div>


<div>
<span className="text-slate-500">
Executions:
</span>

{" "}
{agent.runs}
</div>


<div>
<span className="text-slate-500">
Success Rate:
</span>

{" "}
{agent.success}
</div>

</div>

</div>

)

}