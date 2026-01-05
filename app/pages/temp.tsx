'use client'

import { useEffect, useState } from "react";
import { Res, UserDto } from "../model/dto/userDto";
import { HttpService } from "../service/httpService";

export default function temp() {
    const [users, setUsers] = useState<UserDto[] | null>(null);

  useEffect(() => {
    const gateway = new HttpService();
    gateway.getUsers().then(setUsers);
  }, []);

  if (!users) return <div>Loading...</div>;
  return <h1>{users[0].username}</h1>
}