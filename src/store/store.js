import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import { ChatReducer, TestReducer } from "../reducer/reducer";


const persistConfig = {
      key: 'root',
      storage, // or AsyncStorage for React Native
      whitelist: ['chatreducer'], // only 'user' slice will be persisted
      // blacklist: ['search'], // 'search' slice will NOT be persisted
    };

    const rootReducer = combineReducers({
      testreducer: TestReducer,
      chatreducer: ChatReducer,
    });

    const persistedReducer = persistReducer(persistConfig, rootReducer);



export const store=configureStore({
    reducer:persistedReducer,
    middleware: (getDefaultMiddleware) => [thunk],
})

export const persistor = persistStore(store);