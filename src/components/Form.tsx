"use client";

import React, { useState } from "react";
import { Field, useForm, useStore } from "@tanstack/react-form";
import submitForm from "@/app/action";
import styles from "./Form.module.css"; // Import the CSS module

const Form = () => {
  // Local state to store response message from form submission
  const [response, setResponse] = useState<string | null>(null);

  // Setup the form using @tanstack/react-form's useForm
  const form = useForm({
    defaultValues: {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    // Validate email onChange globally for the form
    validators: {
      onChange: ({ value }) => {
        if (!/\S+@\S+\.\S+/.test(value.email)) {
          return "Email address not valid";
        }
      },
    },

    // onSubmit handler
    onSubmit: async ({ value }) => {
      console.log("Form Value", value);
      const result = submitForm(value); // call submitForm function (assumed async)
      setResponse((await result).message);

      // Reset form if submission was successful
      if ((await result).success) {
        form.reset();
      }
    },
  });

  // Get form-wide error map to show email errors (because of global validator)
  const formErrorMap = useStore(form.store, (state) => state.errorMap);

  return (
    // Apply container styles from CSS module
    <div className={styles.container}>
      {/* Form title with animation */}
      <h1 className={styles.title}>TanStack React Form with Next.js</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        {/* Full Name field */}
        <form.Field
          name="fullname"
          validators={{
            onChange: ({ value }) =>
              !value
                ? "Full Name is required"
                : value.length < 3
                ? "Full Name must be at least 3 characters"
                : undefined,
          }}
          children={(field) => (
            // Wrap each field with a div with animation and spacing
            <div className={styles.fieldWrapper}>
              {/* Label with scoped class */}
              <label htmlFor={field.name} className={styles.label}>
                Full Name:
              </label>

              {/* Input with scoped input class */}
              <input
                id={field.name}
                name={field.name}
                className={styles.input}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />

              {/* Show error messages if any */}
              {field.state.meta.errors ? (
                <em role="alert" className={styles.errorMsg}>
                  {field.state.meta.errors}
                </em>
              ) : null}
            </div>
          )}
        />

        {/* Email field */}
        <form.Field name="email">
          {(field) => (
            <div className={styles.fieldWrapper}>
              <label htmlFor={field.name} className={styles.label}>
                Email:
              </label>
              <input
                id={field.name}
                type="email"
                name={field.name}
                className={styles.input}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {/* Show email validation error from form-wide validator */}
              {formErrorMap.onChange ? (
                <em role="alert" className={styles.errorMsg}>
                  {formErrorMap.onChange}
                </em>
              ) : null}
            </div>
          )}
        </form.Field>

        {/* Password field */}
        <form.Field
          name="password"
          children={(field) => (
            <div className={styles.fieldWrapper}>
              <label htmlFor={field.name} className={styles.label}>
                Password:
              </label>
              <input
                id={field.name}
                type="password"
                name={field.name}
                className={styles.input}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
          )}
        />

        {/* Confirm Password field with validation dependent on 'password' field */}
        <form.Field
          name="confirmPassword"
          validators={{
            onChangeListenTo: ["password"], // Re-validate if password changes
            onChange: ({ value, fieldApi }) => {
              if (value !== fieldApi.form.getFieldValue("password")) {
                return "Passwords do not match";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <div className={styles.fieldWrapper}>
              <label htmlFor={field.name} className={styles.label}>
                Confirm Password:
              </label>
              <input
                id={field.name}
                type="password"
                name={field.name}
                className={styles.input}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors ? (
                <em role="alert" className={styles.errorMsg}>
                  {field.state.meta.errors}
                </em>
              ) : null}
            </div>
          )}
        </form.Field>

        <button type="submit" className={styles.button}>
          Submit
        </button>

        {response && (
          <p className={styles.responseMessage} role="status">
            {response}
          </p>
        )}
      </form>
    </div>
  );
};

export default Form;
