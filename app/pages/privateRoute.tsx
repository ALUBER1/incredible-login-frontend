"use client"

import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

const PrivateRoute = ({children}: {children: ReactNode}) => {
    const [token, setToken] = useState<string | null>(null);
    const router = useRouter();
    
    useEffect(() => {
        setToken(localStorage.getItem('access_token') ?? '')
        !token && router.push('/login')
    })

    return token && children;
};

export default PrivateRoute;