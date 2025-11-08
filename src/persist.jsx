import { persistor } from "./store/store";
import { PersistGate } from "redux-persist/integration/react";

import React from 'react'

function Persist({ children }) {

  return (
    <PersistGate loading={null} persistor={persistor}>

      {children}
    </PersistGate>
  )
}

export default Persist