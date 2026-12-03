"use client"

import { container } from "@/app/classes/classes"
import InputField from "../atoms/inputField"
import SubmitButton from "../atoms/submitButton"
import { ChangeEvent, useState } from "react"
import PasswordInputField from "../atoms/passwordInputField"

enum InvalidType {
    NOERROR, INVALID, WRONGPASSWORD
}

export default function LoginForm({callback, invalid}: {callback: (signInUsername: string, signInPassword: string) => void, invalid: boolean}) {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const handleLogin = () => {
        callback(username, password)
    };

    const handleUsername = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setUsername(tmp);
    };

    const handlePassword = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        setPassword(tmp);
    };

    return ( 
        <div className={container()}>
            <InputField onChange={handleUsername} invalid={invalid}>username</InputField>
            <PasswordInputField onChange={handlePassword} invalid={invalid}>password</PasswordInputField>
            <div className="w-full mt-6">
                <h6 className="w-[50%] cursor-pointer">password dimenticata?</h6>
                <SubmitButton callback={handleLogin}>LOGIN</SubmitButton>
            </div>
        </div>
    )
}