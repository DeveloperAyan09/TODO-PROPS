import React from 'react'

const ListItem = ({ todo, editTodo, removeTodo }) => {
    return (
        <li className="list-item">
            <p>ID : {todo.id}</p>
            <h1>{todo.text}</h1>
            <span>
                <button className="edit-btn" onClick={() => editTodo(todo)}>Edit</button>
                <button className="delete-btn" onClick={() => removeTodo(todo.id)}>Delete</button>
            </span>
        </li>
    )
}

export default ListItem
