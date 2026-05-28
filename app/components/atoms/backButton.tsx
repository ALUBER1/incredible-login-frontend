import { backButtonClass } from "@/app/classes/classes";

export default function BackButton({callback}: {callback: () => void}) {
    return (
        <button className={backButtonClass()} onClick={callback}>
            <span className="material-symbols-outlined md-35 float-left">arrow_back</span>
        </button>
    )
}