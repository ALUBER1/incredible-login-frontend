'use client'

import { UserResponseDto } from "@/app/dto/userResponseDto";
import { useHttp, useLogout } from "@/app/httpProvider";
import { useEffect, useState } from "react";
import TitleText from "../atoms/titleText";
import { messageTitleContainer } from "@/app/classes/classes";

export default function MessageUsername({userId}: {userId: string}) {

    const [ user, setUser ] = useState<UserResponseDto | null>(null);
    const httpProvider = useHttp()
    const logout = useLogout()

    useEffect(() => {
        httpProvider?.getUser(userId)
            .then(setUser)
            .catch(err => {
                if(err.status === 401)logout()
            })
    }, [])

    return (
        <div onClick={() => alert("TO DO!!")} className={messageTitleContainer()}>
            <TitleText>{user?.username}</TitleText>
        </div>
    )
}