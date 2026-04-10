'use client'

import { ChangeEvent, useState } from "react";
import { MessageDto } from "@/app/dto/messageDto";
import MessageInputField from "../atoms/messageInputField";
import SendMessageButton from "../atoms/sendMessageButton";

export default function MessageInput({userId, id, callback}: {userId: string, id: string, callback: (message: MessageDto) => void}) {
    const [message, setMessage] = useState<MessageDto>({
        content: '', 
        sender_uuid: userId, 
        reciever_uuid: id
    });

    const onChange = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        console.log({
            content: tmp, 
            sender_uuid: userId, 
            reciever_uuid: id
        })
        setMessage({
            content: tmp, 
            sender_uuid: userId, 
            reciever_uuid: id
        });
    };

    const submit = () => {
        callback(message)
        setMessage({
            content: '', 
            sender_uuid: userId, 
            reciever_uuid: id
        })
    }

    return (
        <div className="w-full flex flex-row items-center">
            <MessageInputField onChange={onChange} value={message.content} />
            <SendMessageButton callback={submit}>send</SendMessageButton>
        </div>
    )
}