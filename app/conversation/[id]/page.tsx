'use client'

import MessageList from "@/app/components/molecules/messageList";
import { MessageDto } from "@/app/dto/messageDto";
import { useHttp, useLogout } from "@/app/httpProvider";
import React from "react";
import { useEffect, useState } from "react";

export default function Conversation({params}: {params: {id: string}}) {
    const { id } = React.use(params);
    const [ messages, setMessages ] = useState<MessageDto[] | null>(null);
    const httpProvider = useHttp()
    const userId = httpProvider?.getUuid() ?? ""
    const logout = useLogout()

    useEffect(() => {
        httpProvider?.getConversation(id)
            .then(el => setMessages)
            .catch(err => {
                if(err.status === 401)logout()
            })
    })

    return (
        <>
            <MessageList messages={messages} userId={userId} />
        </>
    )
}