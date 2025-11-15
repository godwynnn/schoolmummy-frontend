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
    loading: false
}


export const ChatSlice = createSlice({
    name: 'chat',
    initialState: chatState,
    reducers: {
        SetQuestionData: (state, action) => {
            // state.data=[...state.data,action.payload.data]
            // console.log(action.payload.data)
            if (action.payload.data === null) {
                state.data = []
            } else {


                if (Array.isArray(action.payload.data)) {
                    state.data = [state.data, ...action.payload.data]
                }else{
                    state.data = [...state.data,action.payload.data]
                }

                state.loading = action.payload.loading


            }


            // else {
            //     if (action.payload.data.type === 'chat_message') {
            //         state.data = [...state.data, action.payload.data]
            //         state.loading=action.payload.loading
            //     } else {

            //         state.data = [action.payload.data]
            //         state.loading=action.payload.loading

            //     }

            // }


        }
    }
})


export const { actions: ChatAction, reducer: ChatReducer } = ChatSlice


