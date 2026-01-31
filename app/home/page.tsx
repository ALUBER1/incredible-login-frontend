'use client'

import { useEffect, useState } from "react";
import { UserResponseDto } from "../dto/userResponseDto";
import { useHttp, useLogout } from "../httpProvider";

export default function Temp() {
    const [users, setUsers] = useState<UserResponseDto | null>(null);
    const logout = useLogout();
    const httpProvider = useHttp()

  useEffect(() => {
    const uuid = httpProvider?.getUuid()
    if (uuid?.length == 0)logout()
    httpProvider?.getUser(uuid ?? '').then(setUsers).catch((err) => {
        if (err.status == 401) logout();
    });
  }, []);

  if (!users) return <div>Loading...</div>;
  return <h1>{users.username}</h1>
}