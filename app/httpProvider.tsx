"use client"

import { ReactNode, useContext, createContext } from "react";
import { HttpService } from "./service/httpService";
import { useRouter } from "next/navigation";

const HttpContext = createContext<HttpService | null>(null);

export default function HttpProvider({children}: {children: ReactNode}) {

    const tmp = new HttpService();

    return (
        <HttpContext.Provider value={tmp}>
            {children}
        </HttpContext.Provider>
    )
}

export function useHttp() {
    return useContext(HttpContext)
}

export function useLogout() {
    const router = useRouter();
    return () => {
        localStorage.clear();
        router.replace('/login');
    };
}