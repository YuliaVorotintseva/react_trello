import { useEffect, useState } from 'react'

import { getBoard, getUser, saveUser, type IBoard, type IUser } from './storage';
import SignInModal from './components/SignInModal/SignInModal';
import Board from './components/Board/Board';

import './App.css'

const App = () => {
  const [user, setUser] = useState<IUser | null>(null);
  const [board, setBoard] = useState<IBoard>(getBoard());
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
  }

  return showUserSignIn ? (
    <SignInModal saveUser={handleSaveUser} />
  ) : (
    <Board board={board} user={user} handleBoardChange={setBoard} />
  )
}

export default App;
