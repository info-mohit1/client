import { Redirect } from "wouter";

// Old login page — now using Clerk sign-in
export default function Login() {
  return <Redirect to="/sign-in" />;
}
