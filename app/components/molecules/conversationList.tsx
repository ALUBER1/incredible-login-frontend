import { UserResponseDto } from "@/app/dto/userResponseDto";
import ConversationCard from "../atoms/conversationCard";
import { useRouter } from "next/navigation";

export default function ConversationList({conversations}: {conversations: UserResponseDto[]}) {
    let router = useRouter()
    let callback = (uuid: string) => router.replace(`/conversation/${uuid}`)

    return (
        <div className="overflow-y-auto h-full w-full gap-5 flex flex-col">
            {
                conversations.map((el: UserResponseDto, idx) => {
                    return (
                        <ConversationCard conversation={el} key={idx} callback={callback} />
                    )
                })
            }
        </div>
    )
}