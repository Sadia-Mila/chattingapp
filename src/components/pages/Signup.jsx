import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const Signup = () => {
  const navigate = useNavigate();

  const [userinfo, setUserInfo] = useState({
    name: "",
    email: "",
    password: "",
  });
  // Name
  const handleNameInput = (e) => {
    setUserInfo((prev) => {
      return { ...prev, name: e.target.value };
    });
  };
  //Name
  // Email
  const handleEmailInput = (e) => {
    setUserInfo((prev) => {
      return { ...prev, email: e.target.value };
    });
  };
  // Email
  // Password
  const handlePasswordInput = (e) => {
    setUserInfo((prev) => {
      return { ...prev, password: e.target.value };
    });
  };
  // Password

  //handleSignUpSubmit (Submit)
  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (!userinfo.name || !userinfo.email || !userinfo.password) {
      toast.error("Credential is Missing");
    } else {
      const auth = getAuth();
      createUserWithEmailAndPassword(auth, userinfo.email, userinfo.password)
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;

          toast.success("Data has been sent");
          navigate("/login");
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          // if (errorCode == "auth/email-already-in-use") {
          //   toast.error("Email Is Duplicate");
          // }

          // ..
          // toast.error(errorMessage);
          // // toast.error("Firebase Auth Error:", errorCode, errorMessage);
          // ++++++++++++++++++++++++++++++++++++++++
          function handleCustomAuthError(errorCode) {
            switch (errorCode) {
              case "auth/user-not-found":
                toast.error("User Not Found, It looks like you don't have an account with us. Please sign up!"
                );
                break;
              case "auth/wrong-password":
                toast.error( "Incorrect Password, The password you entered is wrong. Please try again."
                );
                break;
              case "auth/email-already-in-use":
                toast.error("Email Already Registered, This email is already in use. Try logging in or using a different email."
                );
                break;
              case "auth/invalid-email":
                toast.error("Invalid Email, Please enter a valid email address."
                );
                break;
              case "auth/network-request-failed":
                toast.error("Network Error, Please check your internet connection and try again."
                );
                break;
              default:
                toast.error( "Authentication Error, An unexpected error occurred. Please try again later."
                );
            }
          }
          handleCustomAuthError(errorCode)
        });
    }
  };

  //handleSignUpSubmit (Submit)

  return (
    <>
      <Toaster />

      <div className="py-12 bg-gray-100">
        <div className="max-w-[600px] mx-auto">
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>
                Enter your information below to login to your account
              </CardDescription>
              <CardAction>
                <Link to={"/login"}>
                  <Button variant="link">Login</Button>
                </Link>
              </CardAction>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignUpSubmit}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter Your Name"
                      onChange={handleNameInput}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      onChange={handleEmailInput}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="*****"
                      onChange={handlePasswordInput}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full mt-4">
                  SignUp
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Signup;
