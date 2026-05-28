import { ReactNode } from "react";

export default function TitleText({ children, onClick }: { children: ReactNode, onClick: () => void }) {
    return (
        <>
            <p onClick={onClick} className="h-fit w-fit text-4xl cursor-pointer">{children}</p>
        </>
    )
}