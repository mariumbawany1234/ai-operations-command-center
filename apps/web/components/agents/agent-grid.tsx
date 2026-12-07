import { AgentCard } from "./agent-card";


export function AgentGrid({agents}: any){

return (

<div className="
grid
gap-6
md:grid-cols-2
">

{
agents.map((agent:any)=>(
<AgentCard
key={agent.name}
agent={agent}
/>
))
}

</div>

)

}