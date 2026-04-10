import { messageInputClass } from "@/app/classes/classes";
import { ChangeEvent } from "react";

export default function MessageInputField({onChange}: {onChange: (value: ChangeEvent<HTMLInputElement>) => void}) {
    return (
        <input 
            className={messageInputClass()} 
            onChange={onChange} 
            placeholder={"insert a message..."} 
        />
    )
}