import { useForm } from "react-hook-form";

import { useAppDispatch } from "../../app/hooks/useAppDispatch";
import { setUser } from "../../app/reducers/userSlice"

import styles from "./SignInModal.module.css"

export type UserSignInFormData = {
    name: string
}

export const SignInModal = () => {
    const dispatch = useAppDispatch();
    const { register, handleSubmit } = useForm<UserSignInFormData>();

    const onSubmit = (data: UserSignInFormData) => {
        dispatch(setUser({
            id: Date.now().toString(),
            name: data.name.trim()
        }))
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2>Welcome to Trello</h2>
                <p>Write your name to continue</p>
                <form className={styles.modal__form} onSubmit={handleSubmit(onSubmit)}>
                    <input
                        {...register("name", { required: true })}
                        type="text"
                        placeholder="Write your name"
                        autoFocus
                    />
                    <button type="submit">Continue</button>
                </form>
            </div>
        </div>
    )
}