import { UserResponseDto } from "@/app/dto/userResponseDto";
import ConversationCard from "../atoms/conversationCard";
import { useRouter } from "next/navigation";
import { GroupResponseDto } from "@/app/dto/groupResponseDto";
import GroupConversationCard from "../atoms/groupConversationCard";

export default function ConversationList({conversations, groups}: {conversations: UserResponseDto[], groups: GroupResponseDto[]}) {
    let router = useRouter()
    let userCallback = (uuid: string) => router.replace(`/conversation/${uuid}`)
    let groupCallback = (uuid: string) => router.replace(`/group/${uuid}`)

    return (
        <div className="overflow-y-auto h-full w-full gap-5 flex flex-col">
            {
                conversations.map((el: UserResponseDto, idx) => {
                    return (
                        <ConversationCard conversation={el} key={idx} callback={userCallback} />
                    )
                })
            }
            {
                groups.map((group: GroupResponseDto, idx) => {
                    return (
                        <GroupConversationCard group={group} key={idx} callback={groupCallback} />
                    )
                })
            }
        </div>
    )
}