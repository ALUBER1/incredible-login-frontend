import { conversationCard } from "@/app/classes/classes";
import { GroupResponseDto } from "@/app/dto/groupResponseDto";

export default function GroupConversationCard({group, callback}: {group: GroupResponseDto, callback: (uuid: string) => void}) {
    return(
        <div 
            onClick={() => callback(group.uuid)} 
            className={conversationCard()}
        >
            <p className="w-fit text-white">{group.name}</p>
            <p className="w-fit text-white">coming soon :(</p>
        </div>
    )
}