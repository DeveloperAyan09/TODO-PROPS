import { useState } from "react"
import Form from "./components/Form"
import ListGroup from "./components/ListGroup"
import Navbar from "./components/Navbar"

function App() {

    const [todos, setTodos] = useState([
        {
            id: 1,
            text: "Wake-Up"
        },
        {
            id: 2,
            text: "Code"
        },
        {
            id: 3,
            text: "Eat"
        },
        {
            id: 4,
            text: "Sleep"
        },
        {
            id: 5,
            text: "Repeat"
        },
    ])

    const [edit, setEdit] = useState({
        todo: {}, isEdit: false
    })


    const addTodo = (text) => {
        setTodos([{ id: crypto.randomUUID(), text: text }, ...todos])
    }

    const editTodo = (todo) => {
        setEdit({
            todo: todo,
            isEdit: true
        })
    }

    const updateTodo = (oldId, newText) => {
        setTodos(todos.map(todo => todo.id === oldId ? { id: oldId, text: newText } : todo))
        setEdit({ todo: {}, isEdit: false })
    }

    const removeTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }



    return (
        <>
            <Navbar />
            <div className="container">
                <Form addTodo={addTodo} edit={edit} updateTodo={updateTodo} />
                <ListGroup todos={todos} editTodo={editTodo} removeTodo={removeTodo} />
            </div>
        </>
    )
}

export default App