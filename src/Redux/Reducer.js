import { ADDTASK, CHANGEDONE, DELETETASK } from "./ActionTypes"

const initialState = {
    tasks : [
        {description : "Go to gym", isDone : false, id : Math.random()},
        {description : "Buy bread", isDone : true, id : Math.random()},
        {description : "Go Home", isDone : false, id : Math.random()},
    ]
}

const Reducer=(state = initialState, action)=>{
    switch (action.type) {
       
        case ADDTASK : return {...state, tasks : [...state.tasks, {description : action.payload, isDone : false, id : Math.random()}] }

        case CHANGEDONE : return {...state, tasks : state.tasks.map((el,i,t)=> el.id == action.payload ? {...el, isDone : !el.isDone} : el ) }

        case DELETETASK : return {...state, tasks : state.tasks.filter((el,i,t)=> el.id != action.payload)}

        default: return state
    }
}

export default Reducer