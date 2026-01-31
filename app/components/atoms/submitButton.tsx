import { loginButtonClass } from "@/app/classes/classes";

export default function SubmitButton({ children, callback }: {children: string, callback: () => void}) {
    return (
        <button type="button" onClick={callback} className={loginButtonClass()}>
            {children}
        </button>
    )
}