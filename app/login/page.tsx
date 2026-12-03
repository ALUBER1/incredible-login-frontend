'use client'

import { useEffect, useState } from "react";
import { sectionClass } from "../classes/classes";
import LoginForm from "../components/molecules/loginForm";
import SignInForm from "../components/molecules/signInForm";
import SignInWith from "../components/molecules/signInWith";
import { useHttp } from "../httpProvider";
import { useRouter } from "next/navigation";

export default function LandingPage() {
    const httpProvider = useHttp()
    const router = useRouter();

    const [signInInvalid, setSignInInvalid] = useState(false)
    const [loginInvalid, setLoginInvalid] = useState(false)

    useEffect(() => {
        setTimeout(() => {
            if (loginInvalid)
                setLoginInvalid(false)
            }, 1000)
    }, [loginInvalid])

    useEffect(() => {
        setTimeout(() => {
            if (signInInvalid)
                setSignInInvalid(false)
            }, 1000)
    }, [signInInvalid])
    
    const handleSignIn = (signInUsername: string, signInPassword: string) => {
        httpProvider?.createUser({username: signInUsername, password: signInPassword})
            .then(res => {
                httpProvider.setInfo(res.access_token, res.user.uuid)
                router.replace("/home")
            })
            .catch(_ => {
                setSignInInvalid(true)
            })
    }

    const handleLogin = (username: string, password: string) => {
        httpProvider?.login({username, password})
            .then(res => {
                httpProvider.setInfo(res.access_token, res.user.uuid)
                router.replace("/home")
            })
            .catch(_ => {
                setLoginInvalid(true)
            })
    };

    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className={sectionClass()}>
                <div className="w-full flex flex-col items-center justify-end h-[49%] gap-10">
                    <LoginForm callback={handleLogin} invalid={loginInvalid} />
                    <SignInWith />
                </div>
                <hr className="w-[90%]" />
                <div className="w-full flex flex-col items-center justify-start h-[49%]">
                    <SignInForm callback={handleSignIn} invalid={signInInvalid} />
                </div>
            </div>
        </div>
    )
}