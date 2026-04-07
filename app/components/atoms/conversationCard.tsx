import { conversationCard } from "@/app/classes/classes";
import { UserResponseDto } from "@/app/dto/userResponseDto";
import { useRouter } from "next/navigation";

export default function ConversationCard({conversation, callback}: {conversation: UserResponseDto, callback: (uuid: string) => void}) {
    let router = useRouter();
    return (
        <div 
            onClick={() => callback(conversation.uuid)} 
            className={conversationCard()}
        >
            <p className="w-fit text-white">{conversation.username}</p>
            <p className="w-fit text-white">coming soon :(</p>
        </div>
    )
}