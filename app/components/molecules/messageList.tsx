'use client'

import MessageCard from "../atoms/messageCard"
import { useEffect, useState } from "react";
import { useHttp, useLogout } from "@/app/httpProvider";
import { MessageResponseDto } from "@/app/dto/messageResponseDto";

export default function MessageList({ id }: {id: string}) {
    const [ messages, setMessages ] = useState<MessageResponseDto[] | null>(null);
    const httpProvider = useHttp()
    const userId = httpProvider?.getUuid() ?? ""
    const logout = useLogout()

    useEffect(() => {
        httpProvider?.getConversation(id)
            .then(setMessages)
            .catch(err => {
                if(err.status === 401)logout()
            })
    }, [])
    
    return (
        <div className="flex flex-col h-full w-full gap-5 p-10">
            {
                messages?.map((el, index) => {
                    return (
                        <MessageCard message={el} key={index} id={userId} />
                    )
                })
            }
        </div>
    )
}