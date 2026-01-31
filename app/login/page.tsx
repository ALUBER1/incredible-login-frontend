import { loginFormClass } from "../classes/classes";
import LoginForm from "../components/molecules/loginForm";
import SignInForm from "../components/molecules/signInForm";
import SignInWith from "../components/molecules/signInWith";

export default function LandingPage() {
    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className={loginFormClass()}>
                <LoginForm />
                <hr className="w-[90%] mt-20" />
                <SignInWith />
                <hr className="w-[90%] mt-20" />
                <SignInForm />
            </div>
        </div>
    )
}