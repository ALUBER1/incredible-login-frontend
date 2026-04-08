import { MessageDto } from "@/app/dto/messageDto";

export default function MessageCard({ message }: { message: MessageDto }) {
    return (
        <div className="w-full h-fit flex flex-row">
            <p className="h-full w-fit align-left">
                {message.content}
            </p>
        </div>
    )
}