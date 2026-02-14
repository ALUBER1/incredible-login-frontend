import { conversationCard } from "@/app/classes/classes";
import { UserResponseDto } from "@/app/dto/userResponseDto";

export default function ConversationCard({conversation}: {conversation: UserResponseDto}) {
    return (
        <div onClick={() => console.log(conversation.uuid)} className={conversationCard()}>
            <p className="w-fit">{conversation.username}</p>
        </div>
    )
}