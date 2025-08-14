import { useState, type FormEvent } from "react";

import "./SignInModal.css"

export type SignInModalProperties = {
    saveUser: (name: string) => void;
}

const SignInModal = ({ saveUser }: SignInModalProperties) => {
    const [name, setName] = useState("");

    const onSubmit = (event: FormEvent) => {
        event.preventDefault;
        if (name.trim()) saveUser(name.trim());
    }

    return (
        <div className="overlay">
            <div className="modal">
                <h2>Welcome to Trello</h2>
                <p>Write your name to continue</p>
                <form className="modal__form" onSubmit={onSubmit}>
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

export default SignInModal;