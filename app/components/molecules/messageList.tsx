'use client'

import { MessageDto } from "@/app/dto/messageDto"
import MessageCard from "../atoms/messageCard"

export default function MessageList({ messages, userId }: {messages: MessageDto[] | null, userId: string}) {
    return (
        <>
            {
                messages?.map(el => {
                    return (
                        <MessageCard message={el} />
                    )
                })
            }
        </>
    )
}