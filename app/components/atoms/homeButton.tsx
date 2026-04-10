'use client'

import { homeButtonClass } from "@/app/classes/classes"
import { useRouter } from "next/navigation"

export default function HomeButton() {
    const router = useRouter()

    return (
        <div className={homeButtonClass()} onClick={() => router.replace('/home')}>
            <button className="w-fit h-fit cursor-pointer" onClick={() => router.replace('/home')}>HOME</button>
        </div>
    )
}