import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, editTodo } from '../redux/slices/todoSlice'

function Todo() {
    const todos = useSelector(state => state.todoReducer.todo)
    const dispatch = useDispatch()
    const inputRef = useRef()
    const [editId, setEditId] = useState()

    const handleAdd = () => {
        const text = inputRef.current.value
        if (text) {
            if (editId) {
                dispatch(editTodo({ id: editId, text }))
                setEditId()
            } else {
                dispatch(addTodo(text))
            }
        }
        inputRef.current.value = ""

    }

    const handleEdit = (editText) => {
        inputRef.current.value = editText.text
        setEditId(editText.id)

    }

    const handleDelete = (id) => {
        dispatch(deleteTodo(id))
    }
    return (
        <div>
            <div className='text-light text-center bg-black m-5 rounded p-5'>
                <h1>TO-DO APP</h1>
                <div className='d-flex justify-content-center align-items-center'>
                    <input ref={inputRef} style={{ width: '300px' }} type="text" placeholder='Enter a new task' className='form-control me-3' />
                    <button onClick={handleAdd} className='btn btn-success'>
                        {
                            editId ? "UPDATE TASK" : "ADD TASK"
                        }</button>
                </div>
                {todos.map((item, index) => (
                    <div style={{ backgroundColor: 'rgba(56, 56, 56, 0.7)' }} className='d-flex justify-content-between align-items-center rounded p-2 m-3'>
                        <p><span>{index + 1}. </span> {item.text}</p>
                        <div className='d-flex justify-content-center gap-3'>
                            <button onClick={() => handleEdit(item)} className='btn btn-info'>Edit</button>
                            <button onClick={() => handleDelete(item.id)} className='btn btn-danger'>Delete</button>

                        </div>

                    </div>
                ))}
            </div>

        </div>
    )
}

export default Todo