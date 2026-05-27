'use client'

import { messageSectionClass } from "@/app/classes/classes";
import MessageInput from "@/app/components/molecules/messageInput";
import { useEffect, useState } from "react";
import { useHttp, useLogout } from "@/app/httpProvider";
import { useParams } from "next/navigation";
import HomeButton from "@/app/components/atoms/homeButton";
import { GroupResponseDto } from "@/app/dto/groupResponseDto";
import MessageTitle from "@/app/components/molecules/messageTitle";
import { GroupMessageDto } from "@/app/dto/groupMessageDto";
import { GroupMessageResponseDto } from "@/app/dto/groupMessageResponseDto";
import GroupMessageList from "@/app/components/molecules/groupMessageList";

export default function GroupConversation() {
    const params = useParams()
    const groupId = params.id as string
    const httpProvider = useHttp()
    const userId = httpProvider?.getUuid() ?? ""
    const logout = useLogout()

    const [ group, setGroup ] = useState<GroupResponseDto | null>(null);
    const [ messages, setMessages ] = useState<GroupMessageResponseDto[] | null>(null);
    const [ message, setMessage ] = useState<GroupMessageDto>({
        content: '', 
        user_sender_uuid: userId, 
        group_reciever_uuid: groupId
    });
    
    useEffect(() => {
        httpProvider?.getGroup(groupId)
            .then(setGroup)
            .catch(err => {
                if(err.status === 401)logout()
            })
        httpProvider?.getGroupMessages(groupId)
            .then(setMessages)
            .catch(err => {
                if(err.status === 401)logout()
            })
    }, [])

    useEffect(() => {
        if (message.content.length != 0)
            httpProvider?.sendGroupMessage(groupId, message)
                .then(_ => {
                    setMessage({
                        content: '', 
                        user_sender_uuid: userId, 
                        group_reciever_uuid: groupId
                    })

                    return httpProvider.getGroupMessages(groupId)
                })
                .then(setMessages)
                .catch(err => {
                    if(err.status === 401) logout()
                })
    }, [message])

    return (
        <div className="h-full w-full flex items-center justify-center">
            <HomeButton />
            <div className={messageSectionClass()}>
                <MessageTitle title={group?.name ?? ''} />
                <GroupMessageList userId={userId} messages={messages ?? []} />
                <MessageInput callback={message => setMessage({
                    content: message, 
                    user_sender_uuid: userId, 
                    group_reciever_uuid: groupId
                })}/>
            </div>
        </div>
    )
}