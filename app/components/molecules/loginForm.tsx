"use client"

import { container } from "@/app/classes/classes"
import InputField from "../atoms/inputField"
import SubmitButton from "../atoms/submitButton"
import { ChangeEvent, useEffect, useState } from "react"
import { useHttp } from "@/app/httpProvider";
import { useRouter } from "next/navigation"
import PasswordInputField from "../atoms/passwordInputField"

enum InvalidType {
    NOERROR, INVALID, WRONGPASSWORD
}

export default function LoginForm() {
    const router = useRouter();
    const httpProvider = useHttp();
    const [token, setToken] = useState('')
    const [username, setUsername] = useState<string | null>(null);
    const [password, setPassword] = useState<string | null>(null);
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
            <InputField onChange={handleUsername} invalid={invalid != InvalidType.NOERROR}>username</InputField>
            <PasswordInputField onChange={handlePassword} invalid={invalid != InvalidType.NOERROR}>password</PasswordInputField>
            <h6 className="w-[50%] cursor-pointer">password dimenticata?</h6>
            <br />
            <SubmitButton callback={handleSubmit}>LOGIN</SubmitButton>
        </div>
    )
}