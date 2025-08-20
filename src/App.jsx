import { useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts'
import { useEffect } from 'react'
import {TodoForm ,TodoItem} from "./components";

 

function App() {
  
 const [todos,setTodos] = useState([])     // empty array by default bcoz null can create problem

 const addTodo=(todo)=>{

    // parameter todo he obj ahe 
    //  case 1 

    // setTodos(todo)     carefull 
    // bcoz above line makes old array delete and only new todo (current todo ) in list ,manje adhich todo work delete krtai ani fakt new todo astai , so use 
   
    //  case 2
    // ...prev spread operator   && todo not use like this bcoz it is obj if it is string then use it as here it is obj with id, work , etc so use like this downside
    // setTodos( (prev) => [todo,...prev] )
   
    // case 3
    // As todo is obj so spread and id is injected in new work(todo)
    setTodos( (prev)=> [{id:Date.now(),...todo},...prev])
 }

 const updateTodo=(id,todo)=>{
    setTodos( (prev)=> prev.map((prevTodo)=> (prevTodo.id === id ? todo : prevTodo )))
    //      (prev)todos array       (prevTodo)each todo item,id match with each todo item + ternary operator if matched then update else keep as it is
 } 

 const deleteTodo=(id)=>{
      setTodos( (prev) => prev.filter((t)=>t.id !== id ))
 }

 const completeTodo=(id) =>{ 
     setTodos( (prev)=> prev.map((prevTodo)=> prevTodo.id === id ? {...prevTodo,completed : !prevTodo.completed} : prevTodo ))
     //                          (prevTodo) each todo item,true : spread prevTodo(separated each key value pair of single todo item (prevTodo) and updated completed (key) of current prevTodo )                                   
 }

 // jab refresh kare tab previous todo localstorage se wapas screen wr render karaich

 useEffect( ()=>{ 
    const todos = JSON.parse(localStorage.getItem("todos"))                       // str convert to json
    
    if (todos && todos.length > 0) {
        setTodos(todos)
    } 
},[])

// now new todo to store in local storage 
    
    useEffect( ()=>{ 
       localStorage.setItem('todos', JSON.stringify(todos))      // convert to string 
            //              key(parameter of getItem)         ||  stringify ch parameter te work (todo) ahe 
    },[todos])                // state wala todos , dependency madhe ahe te 



  return(
    <TodoProvider value={{todos,addTodo,updateTodo,deleteTodo,completeTodo}}>   
      <div className="bg-[#172842] min-h-screen py-8 ">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">MANAGE YOUR TODOS</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm />
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}

                        {todos.map( (todo) => (
                            <div  key={todo.id} className='w-full'>
                                <TodoItem  todo ={todo}/>
                            </div>
                        ) )}
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}
   
export default App


// value={{}} double curly means inner is for destructuring and outer is syntax i.e formating without dollar in react 