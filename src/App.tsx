import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";

import { SignInModal } from "./components/SignInModal/SignInModal";
import { Board } from "./components/Board/Board";
import { Header } from "./components/Header/Header";
import { persistor, store } from "./app/store";

const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <SignInModal />
      <Header />
      <Board />
    </PersistGate>
  </Provider>
);

export default App;
