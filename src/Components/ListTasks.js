import { useSelector } from "react-redux"
import CardTask from "./CardTask"
import { useState } from "react"

const ListTasks=()=>{

    const tasks = useSelector(state => state.tasks)

    const [filterTask,setFilterTask] = useState('all')
    return(
        <div>
            <>
                <button onClick={()=> setFilterTask('all')}>All</button>
                <button onClick={()=> setFilterTask('done')}>Done</button>
                <button onClick={()=> setFilterTask('notdone')}>Not Done</button>
            </>
    
            {
                filterTask == "all" ? 

                tasks.map((el,i,t)=> <CardTask el={el}/>)
                
                :

                filterTask == "done" ? 

                tasks.filter((el,i,t)=> el.isDone == true).map((el,i,t)=> <CardTask el={el}/>)

                :

                 tasks.filter((el,i,t)=> el.isDone == false).map((el,i,t)=> <CardTask el={el}/>)
                
            }
        </div>
    )
}

export default ListTasks