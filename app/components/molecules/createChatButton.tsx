import { chatButtonsClass, createButtonClass, createButtonContainerClass } from "@/app/classes/classes";
import { useState } from "react";

export default function CreateChatButton({callback}: {callback: () => void}) {
    const [show, setShow] = useState(false)

    return (
        <div className={createButtonContainerClass()}>
            <button className={chatButtonsClass().concat(!show? "invisible": "")}>create user chat</button>
            <button className={chatButtonsClass().concat(!show? "invisible": "")}>create a group</button>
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