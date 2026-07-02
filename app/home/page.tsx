'use client'

import { useEffect, useState } from "react";
import { UserResponseDto } from "../dto/userResponseDto";
import { useHttp, useLogout } from "../httpProvider";
import { sectionClass } from "../classes/classes";
import ConversationList from "../components/molecules/conversationList";
import { GroupResponseDto } from "../dto/groupResponseDto";
import CreateChatButton from "../components/molecules/createChatButton";
import CreateChatOverlay from "../components/molecules/createChatOverlay";

export default function HomePage() {
  const [conversations, setConversations] = useState<UserResponseDto[] | null>(null);
  const [groups, setGroups] = useState<GroupResponseDto[] | null>(null);
  const [type, setType] = useState<string | null>(null)
  const logout = useLogout();
  const httpProvider = useHttp()

  useEffect(() => {
    const uuid = httpProvider?.getUuid()
    if (uuid?.length == 0) logout()

    httpProvider?.getConversations()
      .then(setConversations)
      .catch(err => {
        if (err.status == 401) logout();
      });

    httpProvider?.getUsersGroups()
      .then(setGroups)
      .catch(err => {
        if (err.status == 401) logout();
      })
  }, []);

  if (!conversations) return <div>Loading...</div>;

  return (
    <div className="h-full w-full flex items-center justify-center">
      {
        !type && (
          <>
            <div className={sectionClass()}>
              <ConversationList conversations={conversations} groups={groups ?? []} />
            </div>
            <CreateChatButton callback={setType} />
          </>
        )
      }
      {
        type && (
          <CreateChatOverlay type={type} />
        )
      }
    </div>
  )
}