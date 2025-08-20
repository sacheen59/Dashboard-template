import * as Yup from "yup";

export const registerSchema = Yup.object({
  username: Yup.string()
    .required("Username is required.")
    .matches(
      /^[a-zA-Z0-9_]{3,16}$/,
      "Username must be 3-16 characters long and can only contain letters, numbers, and underscores."
    ),
  email: Yup.string().email("Invalid email.").required("Email is required."),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters.")
    .required("Password is required."),
  confirmPassword: Yup.string()
    .required("confirm password is required.")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export const loginSchema = Yup.object({
  emailOrUsername: Yup.string()
    .test(
      "is-username-or-email",
      "Must be valid email or username",
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
        return emailRegex.test(value || "") || usernameRegex.test(value || "");
      }
    )
    .required("Email or Username is mandatory."),
  password: Yup.string().required("Password is mandatory."),
});

export const passwordResetEmailSchema = Yup.object({
  email: Yup.string().email("Invalid email.").required("please enter email."),
});

export const newPasswordSchema = Yup.object({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters.")
    .required("This field is required."),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "passwords must match")
    .required("This field is required."),
});
