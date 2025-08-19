import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";

import { SignInModal } from "./components/SignInModal/SignInModal";
import { Board } from "./components/Board/Board";
import { Header } from "./components/Header/Header";
import { persistor, store } from "./app/store";
import { useAppSelector } from "./app/hooks/useAppSelector";

const App = () => {
  const user = useAppSelector(state => state.user);
  return (
    !user.currentUser && <SignInModal /> ||
    user.currentUser && (
      <>
        <Header />
        <Board />
      </>
    )
  )
}

const AppWrapper = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
)

export default AppWrapper;
