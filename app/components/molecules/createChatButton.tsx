import { chatButtonsClass, createButtonClass, createButtonContainerClass } from "@/app/classes/classes";
import { useEffect, useState } from "react";

export default function CreateChatButton({callback}: {callback: (type: string) => void}) {
    const [show, setShow] = useState(false);
    const [buttonClass, setClass] = useState("")

    useEffect(
        () => {
            if (show)
                setClass("")
            else
                setClass("invisible")
        }, [show]
    )

    return (
        <div className={createButtonContainerClass()}>
            <button className={chatButtonsClass().concat(buttonClass)} onClick={() => callback("user")}>create user chat</button>
            <button className={chatButtonsClass().concat(buttonClass)} onClick={() => callback("group")}>create a group</button>
            <div className="w-[50px] h-[50px]" title="create a chat or join a group">
                <button className={createButtonClass().concat(show? "rotate-45": "")} onClick={() => setShow(!show)}>
                    <span className="material-symbols-outlined">
                        add
                    </span>
                </button>

            </div>
        </div>
    )
} 