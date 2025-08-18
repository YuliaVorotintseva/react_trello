import { useState, type FC, type FormEvent } from "react";

import styles from "./SignInModal.module.css"

export type SignInModalPropsType = {
    saveUser: (name: string) => void;
}

export const SignInModal: FC<SignInModalPropsType> = (
    { saveUser }: SignInModalPropsType
) => {
    const [name, setName] = useState("");

    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        if (name.trim()) saveUser(name.trim());
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2>Welcome to Trello</h2>
                <p>Write your name to continue</p>
                <form className={styles.modal__form} onSubmit={onSubmit}>
                    <input
                        type="text"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        placeholder="Write your name"
                        autoFocus
                        required
                    />
                    <button type="submit">Continue</button>
                </form>
            </div>
        </div>
    )
}