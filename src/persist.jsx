import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "./store/store";


function Persist({ children }) {

  return (
    <PersistGate loading={null} persistor={persistor}>

      {children}
    </PersistGate>
  )
}

export default Persist