"use client"

import { loginFormClass } from "@/app/classes/classes"
import InputField from "../atoms/inputField"
import SubmitButton from "../atoms/submitButton"
import { ChangeEvent, useState } from "react"
import { useHttp } from "@/app/httpProvider";

export default function LoginForm() {
    const [username, setUsername] = useState<string | null>(null);
    const [password, setPassword] = useState<string | null>(null);
    const [invalid, setInvalid] = useState<boolean>(false);

    const httpProvider = useHttp();

    const handleSubmit = () => {
        if (username && password)
            httpProvider?.login({username, password})
        else
            setInvalid(true)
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
        <div className={loginFormClass()}>
            <InputField onChange={handleUsername} >username</InputField>
            <InputField onChange={handlePassword} >password</InputField>
            <br />
            <SubmitButton callback={handleSubmit}>LOGIN</SubmitButton>
        </div>
    )
}