import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todo',
    initialState: {
        todo: []
    },
    reducers: {
        addTodo: (state, actionByComponent) => {
            state.todo.push({ id: Date.now(), text: actionByComponent.payload })
        },
        editTodo: (state, actionByComponent) => {
            const { id, text } = actionByComponent.payload
            const existingTodo = state.todo.find(item => item.id == id)
            if (existingTodo) {
                existingTodo.text = text
            }


        },
        deleteTodo: (state, actionByComponent) => {
            state.todo = state.todo.filter(item => item.id != actionByComponent.payload)
        }

    }

})

export const { addTodo, editTodo, deleteTodo } = todoSlice.actions

export default todoSlice.reducer