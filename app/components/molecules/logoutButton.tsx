'use client'

import { logoutButtonClass } from "@/app/classes/classes"
import { useLogout } from "@/app/httpProvider"
import { usePathname } from "next/navigation"

export default function logoutButton() {
    let logout = useLogout()
    let pathName = usePathname()

    let show = pathName !== "/login"

    return (
        
        <div className={logoutButtonClass()} hidden={!show} onClick={logout}>
            <button className="w-fit h-fit cursor-pointer" onClick={logout}>LOGOUT</button>
        </div>
        
    )
}