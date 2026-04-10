'use client'

import { sectionClass } from "../classes/classes";
import LoginForm from "../components/molecules/loginForm";
import SignInForm from "../components/molecules/signInForm";
import SignInWith from "../components/molecules/signInWith";
import { useHttp } from "../httpProvider";

export default function LandingPage() {
    const httpProvider = useHttp()

    const handleSignIn = (signInUsername: string, signInPassword: string) => {
        httpProvider?.createUser({username: signInUsername, password: signInPassword})
            .then(res => {
                httpProvider.setInfo(res.access_token, res.user.uuid)
            })
            .catch(_ => {
                console.log("hello")
                return new Error()
            })
    }


    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className={sectionClass()}>
                <LoginForm />
                <SignInWith />
                <hr className="w-[90%] mt-10" />
                <SignInForm callback={handleSignIn} />
            </div>
        </div>
    )
}