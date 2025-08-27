import { Controller, useForm } from "react-hook-form";

import { useAppDispatch } from "../../store/store";
import { setUser } from "../../store/ducks/user/actions";

import styles from "./SignInModal.module.css";

export type UserSignInFormData = {
  name: string;
};

export const SignInModal = () => {
  const dispatch = useAppDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UserSignInFormData>({
    defaultValues: {
      name: ""
    }
  });

  const onSubmit = (data: UserSignInFormData) => {
    dispatch(
      setUser({
        id: Date.now().toString(),
        name: data.name.trim(),
      }),
    );
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Welcome to Trello</h2>
        <p>Write your name to continue</p>
        <form className={styles.modal__form} onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="name"
            control={control}
            rules={{
              required: "Name is required",
              validate: (value) =>
                value.trim().length > 0 ||
                "Name cannot be empty or just spaces",
            }}
            render={({ field }) => (
              <>
                <input
                  {...field}
                  type="text"
                  placeholder="Write your name"
                  autoFocus
                />
                {errors.name && (
                  <p className={styles.form__error_msg}>
                    {errors.name.message}
                  </p>
                )}
              </>
            )}
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Loading..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
};
