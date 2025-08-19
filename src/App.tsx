import { useState } from "react";

import { getBoard, getUser, saveUser } from "./storage";
import type { BoardProps, UserProps } from "./shared/api/types";
import { SignInModal } from "./components/SignInModal/SignInModal";
import { Board } from "./components/Board/Board";
import { Header } from "./components/Header/Header";

const App = () => {
  const [user, setUser] = useState<UserProps | null>(null);
  const [board, setBoard] = useState<BoardProps>(getBoard());
  const [isAuth, setIsAuth] = useState(() => !getUser());

  const handleSaveUser = (name: string) => {
    const newUser = { id: Date.now().toString(), name };
    setUser(newUser);
    saveUser(newUser);
    setIsAuth(false);
  };

  return (
    (isAuth && <SignInModal saveUser={handleSaveUser} />) ||
    (!isAuth && (
      <>
        <Header user={user} />
        <Board board={board} user={user} onBoardChange={setBoard} />
      </>
    ))
  );
};

export default App;
