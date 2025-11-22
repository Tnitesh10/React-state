import{useState} from"react";
import { v4 as uuidv4 } from "uuid";
export default function TodoList(){
    let[todos,setTodos]=useState([{task:"sample-Task",id:uuidv4()}]);
    let[newTodo,setNewTodo]=useState("");

    let addNewTask=() =>{
        setTodos([...todos,{task:newTodo,id:uuidv4}]);
        setNewTodo([""])

    };
    let updateTodoValue=(event)=>{
        setNewTodo(event.target.value);
    };
    let deleteTodo=(id)=>{
        setTodos(todos.filter((todo)=>todo.id !=id));
    };
    let upperCaseAll=()=>{
        setTodos((todos)=>(
            todos.map((todo)=>{
                if(todo.id==id){
                    return{
                        ...todo,
                        task:todo.task.toUpperCase(),
                    };

                }else{
                    return todo;
                }
                
            })
        ));
    };
    let upperCaseOne=(id)=>{
        setTodos((todos)=>(
            todos.map((todo)=>{
                return{
                    ...todo,
                    task:todo.task.toUpperCase(),
                };
            })
        ));
    }
    return(
        <div>
            <input placeholder="add a task"
                   value={newTodo}
                   onChange={updateTodoValue}
                      
            ></input>
            <br></br>
            <button onClick={addNewTask}>Add Task</button>
            <br></br>
            <br></br>
            <br></br>
            <h4>Task Todo</h4>
            <ul>
                {todos.map((todo)=>(
                        <li key={todo.id}>
                            <span>{todo.task}</span>
                            &nbsp;&nbsp;&nbsp;
                            <button onClick={()=> deleteTodo(todo.id)}>delete</button>
                            <botton onClick={()=>UpperCaseOne(todo.id)}>UpperCase One</botton>
                            </li>
                    )
                )}
            </ul>
            <br></br>
            <button onClick={upperCaseAll}>UpperCase All</button>
        </div>
    )
}