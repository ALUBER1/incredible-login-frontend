import { inputFieldClass, invalidInputClass } from "@/app/classes/classes";
import { ChangeEvent } from "react";

export default function PasswordInputField({onChange, children, invalid}: {onChange: (value: ChangeEvent<HTMLInputElement>) => void, children: string, invalid: boolean}) {
    return (
        <input 
            className={invalid? invalidInputClass() : inputFieldClass()} 
            onChange={onChange} 
            placeholder={children} 
            type="password"
        />
    )
}