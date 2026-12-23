import React from "react"; // importing react to create the component
import { useForm } from "react-hook-form"; // importing useform to handle the login form
import { useNavigate } from "react-router-dom"; // importing usenavigate to move to another page
import "./Login.css"; // importing css for styling the login page

function Login() {
  // getting the form functions to register inputs, submit and reset the form
  let { register, handleSubmit, reset } = useForm();

  // using navigate to move between pages
  let navigate = useNavigate();

  // function to handle the login process
  let loginLogics = (loginData) => {
    // getting the registered users from local storage
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // checking whether the entered email and password match any registered user
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    // checking if the user details are correct
    if (validUser) {
      // saving the logged in user's details in local storage
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      // navigating to the veg page after successful login
      navigate("/veg");

      // refreshing the page to update the login status
      window.location.reload();
    } else {
      // showing an alert if the entered details are incorrect
      alert("login Faillllll Please wake up check code");
    }
  };

  return (
    <>
      {/* handling the form submission using handleSubmit */}
      <form onSubmit={handleSubmit(loginLogics)}>
        {/* input field to enter the registered email */}
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        {/* input field to enter the password */}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        {/* button to submit the login form */}
        <button type="submit">Login</button>
      </form>
    </>
  );
}

// exporting the login component
export default Login;