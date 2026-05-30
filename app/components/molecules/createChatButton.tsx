import { createButtonClass, createButtonContainerClass } from "@/app/classes/classes";

export default function CreateChatButton({callback}: {callback: () => void}) {
    return (
        <div className={createButtonContainerClass()} title="create a chat or join a group">
            <button className={createButtonClass()} onClick={callback}>
                <span className="material-symbols-outlined">
                    add
                </span>
            </button>
        </div>
    )
} 