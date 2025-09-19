import React from 'react'
import type { Todo } from '../model';
import { FaEdit } from 'react-icons/fa';
import { RiDeleteBin3Fill } from 'react-icons/ri';
import { IoCheckmarkDoneSharp } from 'react-icons/io5';
import './InptField.css'

type Props={
    todo:Todo;
    todos:Todo[];
    setTodos:React.Dispatch<React.SetStateAction<Array<Todo>>>;
    
}
const singleTodo :React.FC<{todo:Todo,todos:Array<Todo>,setTodos:React.Dispatch<React.SetStateAction<Todo[]>>}> =
({todo,todos,setTodos})=>
 {
    const handleDone=(id:number)=>{
        setTodos(todos.map((todo)=>todo.id===id?{...todo,isDone:!todo.isDone}:todo));
    };
  return (
    <form className='todosSingle'>
        {
            todo.isDone?(
            <s className='todosSingleText'>{todo.todo}</s>

            ):(
            <span className='todosSingleText'>{todo.todo}</span>
            )
        }
        <div>
            <span className='icon'>
             <FaEdit />
            </span>
            <span className='icon'>
                <RiDeleteBin3Fill />
            </span>
            <span className='icon' onClick={()=>handleDone(todo.id)}>
                <IoCheckmarkDoneSharp />
            </span>
        </div>
    </form>
)
}

export default singleTodo