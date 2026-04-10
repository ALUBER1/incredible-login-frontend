import { sendMessageButtonClass } from "@/app/classes/classes";

export default function SendMessageButton({ children, callback }: {children: string, callback: () => void}) {
    return (
        <button type="button" onClick={callback} className={sendMessageButtonClass()}>
            {children}
        </button>
    )
}