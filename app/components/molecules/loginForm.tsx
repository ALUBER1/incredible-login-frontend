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

    useEffect(
        () => {
            if (localStorage && localStorage.getItem('ACCESS_TOKEN'))
                router.replace('/home')
        }, [token]
    )


    const [username, setUsername] = useState<string | null>(null);
    const [password, setPassword] = useState<string | null>(null);
    const [invalid, setInvalid] = useState<InvalidType>(InvalidType.NOERROR);



    const handleSubmit = () => {
        if (username && password)
            httpProvider?.login({username, password})
                .catch(() => setInvalid(InvalidType.WRONGPASSWORD))
                .then((res) => {
                    if (res) {
                        httpProvider.setToken(res)
                        setToken(res)
                    } else
                        setInvalid(InvalidType.WRONGPASSWORD)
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

    return ( 
        <div className={loginFormClass()}>
            <InputField onChange={handleUsername} >username</InputField>
            <InputField onChange={handlePassword} >password</InputField>
            <br />
            <SubmitButton callback={handleSubmit}>LOGIN</SubmitButton>
        </div>
    )
}