'use client'

import { ChangeEvent, useEffect, useState } from "react";
import InputField from "../atoms/inputField";
import SubmitButton from "../atoms/submitButton";
import { useRouter } from "next/navigation";
import { container } from "@/app/classes/classes";
import PasswordInputField from "../atoms/passwordInputField";

enum InvalidType {
    NOERROR, INVALID, WRONGPASSWORD
}

export default function SignInForm({callback}: {callback: (signInUsername: string, signInPassword: string) => void}) {
    const [signInUsername, setSignInUsername] = useState<string | null>(null);
    const [signInPassword, setSignInPassword] = useState<string | null>(null);
    const router = useRouter();
    const [invalid, setInvalid] = useState<InvalidType>(InvalidType.NOERROR);

    useEffect(() => {
        setTimeout(() => {
            if (invalid != InvalidType.NOERROR)
                setInvalid(InvalidType.NOERROR)
            }, 1000)
    }, [invalid])

    const handleSignIn = () => {
        if (signInUsername && signInPassword) {
            try {
                callback(signInUsername, signInPassword)
                router.replace("/home")
            } catch(_) {
                console.log("hello1")
                setInvalid(InvalidType.INVALID)
            }
        } else {
            setInvalid(InvalidType.INVALID)
        }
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