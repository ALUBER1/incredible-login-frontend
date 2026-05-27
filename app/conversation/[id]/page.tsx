'use client'

import { messageSectionClass } from "@/app/classes/classes";
import MessageList from "@/app/components/molecules/messageList";
import MessageInput from "@/app/components/molecules/messageInput";
import { useEffect, useState } from "react";
import { MessageResponseDto } from "@/app/dto/messageResponseDto";
import { useHttp, useLogout } from "@/app/httpProvider";
import { UserResponseDto } from "@/app/dto/userResponseDto";
import { MessageDto } from "@/app/dto/messageDto";
import { useParams } from "next/navigation";
import HomeButton from "@/app/components/atoms/homeButton";
import MessageTitle from "@/app/components/molecules/messageTitle";

export default function Conversation() {
    const params = useParams()
    const id = params.id as string
    const httpProvider = useHttp()
    const userId = httpProvider?.getUuid() ?? ""
    const logout = useLogout()

    const [ user, setUser ] = useState<UserResponseDto | null>(null);
    const [ messages, setMessages ] = useState<MessageResponseDto[] | null>(null);
    const [message, setMessage] = useState<MessageDto>({
        content: '', 
        sender_uuid: userId, 
        reciever_uuid: id
    });
    
    useEffect(() => {
        httpProvider?.getUser(id)
            .then(setUser)
            .catch(err => {
                if(err.status === 401)logout()
            })
        httpProvider?.getConversation(id)
            .then(setMessages)
            .catch(err => {
                if(err.status === 401)logout()
            })
    }, [])

    useEffect(() => {
        if (message.content.length != 0)
            httpProvider?.sendMessage(message)
                .then(_ => {
                    setMessage({
                        content: '', 
                        sender_uuid: userId, 
                        reciever_uuid: id
                    })

                    return httpProvider.getConversation(id)
                })
                .then(setMessages)
                .catch(err => {
                    if(err.status === 401)logout()
                })
    }, [message])

    return (
        <div className="h-full w-full flex items-center justify-center">
            <HomeButton />
            <div className={messageSectionClass()}>
                <MessageTitle title={user?.username ?? ''} />
                <MessageList userId={userId} messages={messages ?? []} />
                <MessageInput callback={message => setMessage({
                    content: message, 
                    sender_uuid: userId, 
                    reciever_uuid: id
                })}/>
            </div>
        </div>
    )
}