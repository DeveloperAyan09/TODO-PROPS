import React, { useEffect, useState } from 'react'

const Form = ({ addTodo, edit, updateTodo }) => {

    const [text, setText] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!edit.isEdit) {
            addTodo(text)
        } else {
            updateTodo(edit.todo.id, text)
        }
        setText("")
    }

    useEffect(() => {
        setText(edit.todo.text)
    }, [edit])


    return (
        <form className="card" onSubmit={(e) => handleSubmit(e)}>
            <input value={text} onChange={e => setText(e.target.value)} type="text" placeholder="Enter Text" />
            <button className="save-btn">Save</button>
        </form>
    )
}

export default Form
