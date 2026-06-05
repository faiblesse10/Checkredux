import { useDispatch } from "react-redux"
import { changeDone, deleteTask } from "../Redux/Actions"

const CardTask=({el})=>{


    const dispatch = useDispatch()

    return(
        <div>
            <h2 className={el.isDone ? "marie" :""}>{el.description}</h2>
            {/* <h3>{el.isDone ? "TRUE" : "FALSE"}</h3> */}
            <button onClick={()=> dispatch(deleteTask(el.id))}>Delete</button>
            <button onClick={()=> dispatch(changeDone(el.id))}>{el.isDone ? "Not Done" : "Done"}</button>
        </div>
    )
}

export default CardTask