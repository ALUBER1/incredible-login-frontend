import { messageInputClass } from "@/app/classes/classes";
import { ChangeEvent } from "react";

export default function MessageInputField({onChange, value}: {onChange: (value: ChangeEvent<HTMLInputElement>) => void, value: string}) {
    return (
        <input 
            className={messageInputClass()} 
            onChange={onChange} 
            placeholder={"insert a message..."} 
            value={value}
        />
    )
}