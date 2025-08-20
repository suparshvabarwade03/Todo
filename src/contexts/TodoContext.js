import { createContext,useContext } from "react";

export const TodoContext=createContext({
     todos : [                               // todos is array of obj in  which contains todo list and each todo item (todo) has its own id,msg(work,todo),status(isCompleted)
        {
            id : 1,
            todo : "",
            completed : false
        }
     ],
     // following are method and function defn is written in app.jsx 

     addTodo : (todo)=>{},
     updateTodo : (id,todo)=>{},
     deleteTodo : (id)=>{},
     completeTodo : (id)=>{},
})

export const TodoProvider = TodoContext.Provider

// above line for consize code i.e instead of wrapping in TodoContext.Provider wrap in TodoProvider

export const useTodo=function(){
    return useContext(TodoContext);
}