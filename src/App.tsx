import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";

import { SignInModal } from "./components/SignInModal/SignInModal";
import { Board } from "./components/Board/Board";
import { persistor, store } from "./store/store";
import { useAppSelector } from "./store/store";
import { MainLayout } from "./layouts/MainLayout/MainLayout";

const App = () => {
  const isAuth = useAppSelector((state) => state.user.currentUser);

  return (
    <>
      {isAuth ? <MainLayout children={<Board />} /> : <SignInModal />}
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
