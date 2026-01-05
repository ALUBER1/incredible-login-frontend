'use client'

import { useEffect, useState } from "react";
import { UserResponseDto } from "../dto/userResponseDto";
import { HttpService } from "../service/httpService";

export default function temp() {
    const [users, setUsers] = useState<UserResponseDto | null>(null);

  useEffect(() => {
    const gateway = new HttpService();
    gateway.getUser("14bdc86a-1c6b-43d9-aa32-9c445fb5a086").then(setUsers);
  }, []);

  if (!users) return <div>Loading...</div>;
  return <h1>{users.username}</h1>
}