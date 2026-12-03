'use client'

import { ChangeEvent, useState } from "react";
import InputField from "../atoms/inputField";
import SubmitButton from "../atoms/submitButton";
import { container } from "@/app/classes/classes";
import PasswordInputField from "../atoms/passwordInputField";

enum InvalidType {
    NOERROR, INVALID, WRONGPASSWORD
}

export default function SignInForm({callback, invalid}: {callback: (signInUsername: string, signInPassword: string) => void, invalid: boolean}) {
    const [signInUsername, setSignInUsername] = useState<string>('');
    const [signInPassword, setSignInPassword] = useState<string>('');

    const handleSignIn = () => {
        callback(signInUsername, signInPassword)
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
            <div className="h-full w-full">
                <InputField onChange={handleSignInUsername} invalid={invalid}>username</InputField>
                <PasswordInputField onChange={handleSignInPassword} invalid={invalid}>password</PasswordInputField><br />
            </div>
            <div className="h-full w-full mt-6">
                <SubmitButton callback={handleSignIn}>Sign In</SubmitButton>
            </div>
        </div>
    )
}