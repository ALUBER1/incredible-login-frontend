"use client"

import { loginFormClass } from "@/app/classes/classes"
import InputField from "../atoms/inputField"
import SubmitButton from "../atoms/submitButton"
import { ChangeEvent, useEffect, useState } from "react"
import { useHttp } from "@/app/httpProvider";
import { useRouter } from "next/navigation"

enum InvalidType {
    NOERROR, INVALID, WRONGPASSWORD
}

export default function LoginForm() {
    const router = useRouter();
    const httpProvider = useHttp();
    const [token, setToken] = useState('')
    const [username, setUsername] = useState<string | null>(null);
    const [password, setPassword] = useState<string | null>(null);
    const [signInUsername, setSignInUsername] = useState<string | null>(null);
    const [signInPassword, setSignInPassword] = useState<string | null>(null);
    const [invalid, setInvalid] = useState<InvalidType>(InvalidType.NOERROR);

    useEffect(
        () => {
            if (localStorage && localStorage.getItem('ACCESS_TOKEN'))
                router.replace('/home')
        }, [token]
    )

    useEffect(() => {
        setTimeout(() => {
            if (invalid != InvalidType.NOERROR)
                setInvalid(InvalidType.NOERROR)
            }, 1000)
    }, [invalid])

    const handleSubmit = () => {
        if (username && password)
            httpProvider?.login({username, password})
                .catch(() => setInvalid(InvalidType.WRONGPASSWORD))
                .then((res) => {
                    if (res) {
                        httpProvider.setInfo(res.access_token, res.user.uuid)
                        setToken(res.access_token)
                    } else{
                        setInvalid(InvalidType.WRONGPASSWORD)
                    console.log(invalid)}
                })
        else
            setInvalid(InvalidType.INVALID)
    };

    const handleSignIn = () => {
        if (signInUsername && signInPassword)
            httpProvider?.createUser({username: signInUsername, password: signInPassword})
                .then((res) => {
                    httpProvider.setInfo(res.access_token, res.user.uuid)
                    setToken(res.access_token)
                })
        else
            setInvalid(InvalidType.INVALID)
    };

    const handleUsername = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setUsername(tmp);
    };

    const handlePassword = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setPassword(tmp);
    };

    const handleSignInUsername = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setSignInUsername(tmp);
    };

    const handleSignInPassword = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setSignInPassword(tmp);
    };

    return ( 
        <div className={loginFormClass()}>
            <InputField onChange={handleUsername} invalid={invalid != InvalidType.NOERROR}>username</InputField>
            <InputField onChange={handlePassword} invalid={invalid != InvalidType.NOERROR}>password</InputField>
            <h6 className="w-[50%] cursor-pointer">password dimenticata?</h6>
            <br />
            <SubmitButton callback={handleSubmit}>LOGIN</SubmitButton>
            <hr className="w-[90%] mt-20" />
            <h1 className="h-[3em] text-2xl">Non hai un account? Registrati!</h1>
            <InputField onChange={handleSignInUsername} invalid={false}>username</InputField>
            <InputField onChange={handleSignInPassword} invalid={false}>password</InputField>
            <br />
            <SubmitButton callback={handleSignIn}>Sign In</SubmitButton>
            <hr className="w-[90%] mt-20" />
            <h6 className="mt-3">Login con</h6>
            <div className="mt-6 flex flex-row gap-6">
                <a href="https://google.com"><img src="resources/google.png" alt="login with google" /></a>
                <a href="https://google.com"><img src="resources/github.png" alt="login with github" /></a>
            </div>
        </div>
    )
}