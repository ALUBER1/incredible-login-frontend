import LandingPage from "./login/page";
import PrivateRoute from "./pages/privateRoute";
import HomePage from "./home/page";
import { redirect } from "next/navigation";

export default function Home() {
  return (
    <PrivateRoute>
      <HomePage />
    </PrivateRoute>
  )
}
