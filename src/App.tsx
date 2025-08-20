import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";

import { SignInModal } from "./components/SignInModal/SignInModal";
import { Board } from "./components/Board/Board";
import { Header } from "./components/Header/Header";
import { persistor, store } from "./store/store";
import { useAppSelector } from "./store/hooks/useAppSelector";

const App = () => {
  const isAuth = useAppSelector((state) => !state.user.currentUser);

  return isAuth ? (
    <SignInModal />
  ) : (
    <>
      <Header />
      <Board />
    </>
  );
};

const AppWrapper = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
);

export default AppWrapper;
