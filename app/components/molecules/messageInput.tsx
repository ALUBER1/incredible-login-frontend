'use client'

import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { MessageDto } from "@/app/dto/messageDto";
import MessageInputField from "../atoms/messageInputField";
import { useHttp } from "@/app/httpProvider";
import SendMessageButton from "../atoms/sendMessageButton";

export default function MessageInput({id, callback}: {id: string, callback: (message: MessageDto) => void}) {
    const httpProvider = useHttp()
    const [message, setMessage] = useState<MessageDto>({
        content: '', 
        sender_uuid: httpProvider?.getUuid() ?? '', 
        reciever_uuid: id
    });

    
    const onChange = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        console.log({
            content: tmp, 
            sender_uuid: httpProvider?.getUuid() ?? '', 
            reciever_uuid: id
        })
        setMessage({
            content: tmp, 
            sender_uuid: httpProvider?.getUuid() ?? '', 
            reciever_uuid: id
        });
    };

    const submit = useCallback(() => {
        httpProvider?.sendMessage(message)
    }, [message])

    return (
        <div className="w-full flex flex-row items-center">
            <MessageInputField onChange={onChange} />
            <SendMessageButton callback={submit}>send</SendMessageButton>
        </div>
    )
}