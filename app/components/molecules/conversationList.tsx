import { UserResponseDto } from "@/app/dto/userResponseDto";
import ConversationCard from "../atoms/conversationCard";

export default function ConversationList({conversations}: {conversations: UserResponseDto[]}) {
    return (
        <div className="overflow-y-auto h-full w-full">
            {
                conversations.map((el: UserResponseDto, idx) => {
                    return (
                        <ConversationCard conversation={el} key={idx} />
                    )
                })
            }
        </div>
    )
}