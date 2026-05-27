import MessageCard from "../atoms/messageCard"
import { MessageResponseDto } from "@/app/dto/messageResponseDto";

export default function MessageList({ userId, messages }: {userId: string, messages: MessageResponseDto[]}) {
    
    return (
        <div className="flex flex-col h-full w-full gap-5 p-10">
            {
                messages?.map((el, index) => {
                    return (
                        <MessageCard message={el.content} key={index} sent={userId == el.sender_uuid} />
                    )
                })
            }
        </div>
    )
}