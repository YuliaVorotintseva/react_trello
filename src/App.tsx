import { useEffect, useState } from "react";

import { getBoard, getUser, saveUser } from "./storage";
import type { BoardProps, UserProps } from "./shared/api/types";
import { SignInModal } from "./components/SignInModal/SignInModal";
import { Board } from "./components/Board/Board";
import { Header } from "./components/Header/Header";

const App = () => {
  const [user, setUser] = useState<UserProps | null>(null);
  const [board, setBoard] = useState<BoardProps>(getBoard());
  const [showUserSignIn, setShowUserSignIn] = useState(false);

  useEffect(() => {
    const userFromStore = getUser();
    if (!userFromStore) {
      setShowUserSignIn(true);
    } else {
      setUser(userFromStore);
    }
  }, []);

  const handleSaveUser = (name: string) => {
    const newUser = { id: Date.now().toString(), name };
    setUser(newUser);
    saveUser(newUser);
    setShowUserSignIn(false);
  };

  return showUserSignIn ? (
    <SignInModal saveUser={handleSaveUser} />
  ) : (
    <>
      <Header user={user} />
      <Board board={board} user={user} handleBoardChange={setBoard} />
    </>
  );
};

export default App;
