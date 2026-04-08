import { ReactNode } from "react";

export default function TitleText({ children }: { children: ReactNode }) {
    return (
        <>
            <p className="h-fit w-fit text-4xl">{children}</p>
        </>
    )
}