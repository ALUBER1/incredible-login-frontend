import { inputFieldClass } from "@/app/classes/classes";
import { ChangeEvent } from "react";

export default function InputField({onChange, children}: {onChange: (value: ChangeEvent<HTMLInputElement>) => void, children: string}) {
    return <input className={inputFieldClass()} onChange={onChange} placeholder={children} />
}