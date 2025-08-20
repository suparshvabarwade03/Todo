import React from "react";
import { useState } from "react";
import { useTodo } from "../contexts";

function TodoForm() {
    
    const [todo,setTodo]=useState("")          // individual todo ke liye state hai
    const {addTodo} =useTodo()

    const add = (e)=>{
      e.preventDefault()

      if ( !todo ) return

    //   addTodo(todo)  we cannot pass like this bcoz todo must be obj bcoz addTodo function madhe id ten ani spread todo he obj wr apply honar 
    //   addTodo({ id : Date.now() , todo : todo , completed : false })   // this is correct but in addTodo we have given  id i.e Date.now  and here we again setting the id then error + if key and value is same then according to new syntax we use following syntax see todo

    addTodo({  todo , completed : false })
    setTodo("")     // clear for good practice i.e when new todo is added then input field must be empty for new todo to addd  
    }

    return (
        <form  onSubmit={add} className="flex ">
            <input   
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={todo}
                onChange={ (e)=> setTodo(e.target.value)}
            />  
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-orange-700 text-white shrink-0 hover:bg-orange-900">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

