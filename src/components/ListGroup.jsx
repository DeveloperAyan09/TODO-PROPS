import React from 'react'
import ListItem from './ListItem'

const ListGroup = ({ todos, editTodo, removeTodo }) => {
    return (
        <ul className="card">
            {
                todos.map((todo) => {
                    return (
                        <ListItem key={todo.id} todo={todo} editTodo={editTodo} removeTodo={removeTodo} />
                    )
                })
            }
        </ul>
    )
}

export default ListGroup
