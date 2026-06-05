import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../Redux/Actions"

const AddTask=()=>{

    const [description, setDescription] = useState("")

    const dispatch = useDispatch()

    const handleTask=()=>{

        if(description == ""){
            alert("Votre champs est vide")
        }else{
            dispatch(addTask(description))
            setDescription("")
        }
        
    }

    return(
        <div>
            <input value={description} type="text" onChange={(e)=> setDescription(e.target.value)}/>
            <button onClick={()=> handleTask()}>Add</button>
        </div>
    )
}

export default AddTask