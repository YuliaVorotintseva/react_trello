import type { UserProps } from "../../shared/api/types"

import styles from "./Header.module.css"

export type HeaderPropsType = {
    user: UserProps | null
}

export const Header = ({ user }: HeaderPropsType) => (
    <div className={styles.header}>
        <h1>Project management</h1>
        <h2>{user?.name}</h2>
    </div>
)