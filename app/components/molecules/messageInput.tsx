'use client'

import { ChangeEvent, useState } from "react";
import MessageInputField from "../atoms/messageInputField";
import SendMessageButton from "../atoms/sendMessageButton";

export default function MessageInput({callback}: {callback: (message: string) => void}) {
    const [message, setMessage] = useState<string>('');

    const onChange = (value: ChangeEvent<HTMLInputElement>) => {
        const tmp = value.target.value;
        
        setMessage(tmp);
    };

    const submit = () => {
        callback(message)
        setMessage('')
    }

    return (
        <div className="w-full flex flex-row items-center">
            <MessageInputField onChange={onChange} value={message} />
            <SendMessageButton callback={submit}>send</SendMessageButton>
        </div>
    )
}