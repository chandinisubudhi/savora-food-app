import React from "react"; // importing react to create the component
import { useForm } from "react-hook-form"; // importing useform to handle the registration form
import "./Register.css"; // importing css for styling the register page

function Register() {
  // getting the form functions to register inputs, submit and reset the form
  const { register, handleSubmit, reset } = useForm();
  

  // function to handle the registration process
  let registerLogics = (userdata) => {
    // getting the already registered users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // adding the new user details to the existing users array
    users.push(userdata);

    // saving all the user details in local storage
    localStorage.setItem("users", JSON.stringify(users));

    // displaying a message after successful registration
    alert("Registration successful!");
     

    // clearing all the input fields after registration
    reset();
  };

  return (
    <>
      {/* handling the form submission using handleSubmit */}
      <form onSubmit={handleSubmit(registerLogics)}>
        {/* input field to enter the user's name */}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br></br>

        {/* input field to enter the password */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        {/* input field to enter the email address */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        {/* input field to enter the phone number */}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>

        {/* button to submit the registration form */}
        <button type="submit"> Register </button>
      </form>
    </>
  );
}

// exporting the register component
export default Register;