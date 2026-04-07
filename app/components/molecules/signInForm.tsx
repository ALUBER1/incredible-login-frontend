'use client'

import { ChangeEvent, useEffect, useState } from "react";
import InputField from "../atoms/inputField";
import SubmitButton from "../atoms/submitButton";
import { useRouter } from "next/navigation";
import { useHttp } from "@/app/httpProvider";
import { container } from "@/app/classes/classes";
import PasswordInputField from "../atoms/passwordInputField";

enum InvalidType {
    NOERROR, INVALID, WRONGPASSWORD
}

export default function SignInForm() {
    const [signInUsername, setSignInUsername] = useState<string | null>(null);
    const [signInPassword, setSignInPassword] = useState<string | null>(null);
    const router = useRouter();
    const httpProvider = useHttp();
    const [token, setToken] = useState('')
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

    const handleSignInUsername = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setSignInUsername(tmp);
    };

    const handleSignInPassword = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setSignInPassword(tmp);
    };

    return (
        <div className={container()}>
            <h1 className="h-[3em] text-2xl">Non hai un account? Registrati!</h1>
            <InputField onChange={handleSignInUsername} invalid={invalid != InvalidType.NOERROR}>username</InputField>
            <PasswordInputField onChange={handleSignInPassword} invalid={invalid != InvalidType.NOERROR}>password</PasswordInputField><br />
            <SubmitButton callback={handleSignIn}>Sign In</SubmitButton>
        </div>
    )
}