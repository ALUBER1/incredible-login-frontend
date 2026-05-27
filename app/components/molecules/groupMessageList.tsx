import MessageCard from "../atoms/messageCard"
import { GroupMessageResponseDto } from "@/app/dto/groupMessageResponseDto";

export default function GroupMessageList({ userId, messages }: {userId: string, messages: GroupMessageResponseDto[]}) {
    
    return (
        <div className="flex flex-col h-full w-full gap-5 p-10">
            {
                messages?.map((el, index) => {
                    return (
                        <MessageCard message={el.content} key={index} sent={userId == el.user_sender_uuid} />
                    )
                })
            }
        </div>
    )
}