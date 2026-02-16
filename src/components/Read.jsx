import React, { useContext } from 'react'
import "./Read.css";
import { todocontext } from '../Wrapper';
import { toast } from 'react-toastify';

const Read = () => {
    
   const [todos,settodos] = useContext(todocontext);
   

 

    const DeleteHandler = (id) => {
      const filtedtodo = todos.filter(todo => todo.id != id);
      settodos(filtedtodo);
      toast.error("Todo Deleted");
    }

    const rendertodos = todos.map(todo => {
        return <li className="mx-10" key={todo.id}>{todo.title} | {" "} <samp onClick={() => DeleteHandler(todo.id)}>Delete</samp></li>
    })
    return (
        <>
            <h1 className="mx-5 text-white">Pending Todos</h1>
            <ol>{rendertodos}</ol>
        </>
    )
}

export default Read
