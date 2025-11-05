import { createSlice } from "@reduxjs/toolkit";




const TestState = {
    answers: {},
    time_left: 0,
}

export const TestSlice = createSlice({
    name: 'test',
    initialState: TestState,
    reducers: {
        setAnswers: (state, action) => {
            if (action.payload.answers === null) {
                state.answers = {}
            } else {
                state.answers = action.payload.answers
            }

        },
        setTimeLeft: (state, action) => {
            state.time_left = action.payload.time_left
        }
    }
})

export const { actions: TestAction, reducer: TestReducer } = TestSlice




const chatState = {
    subject: "",
    no_questions: 1,
    class: "",
    loading: false,
    relayed: null,
    prompt_type: 'question',
    data: [],
}


export const ChatSlice = createSlice({
    name: 'chat',
    initialState: chatState,
    reducers: {
        SetQuestionData: (state, action) => {
            console.log(action.payload.data)
            state.subject = action.payload.subject
            state.no_questions = action.payload.no_questions
            state.class = action.payload.class
            state.loading = action.payload.loading
            state.relayed = action.payload.relayed
            state.prompt_type = action.payload.prompt_type

            if (action.payload.from_ws === true) {
                console.log('before ', state.data)
                state.data = [action.payload.data]
                console.log('after ', state.data)
            }

        }
    }
})


export const { actions: ChatAction, reducer: ChatReducer } = ChatSlice


