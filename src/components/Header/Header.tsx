import { useAppSelector } from "../../app/hooks/useAppSelector"

import styles from "./Header.module.css"

export const Header = () => {
    const user = useAppSelector(state => state.user.currentUser);

    return (
        <div className={styles.header}>
            <h1>Project management</h1>
            <h2>{user?.name}</h2>
        </div>
    )
}