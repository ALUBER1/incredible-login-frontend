import { messageRecievedClass, messageSentClass } from "@/app/classes/classes";
import { MessageResponseDto } from "@/app/dto/messageResponseDto";

export default function MessageCard({ message, id }: { message: MessageResponseDto, id: string }) {
    const tmp: string = message.sender_uuid === id? messageSentClass() : messageRecievedClass();
    const temp: string = (message.sender_uuid === id? "justify-end" : "")
    
    return (
        <div className={`w-full h-fit flex flex-row ${temp}`}>
            <p className={tmp}>
                {message.content}
            </p>
        </div>
    )
}