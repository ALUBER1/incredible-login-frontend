import { MessageDto } from "@/app/dto/messageDto";

export default function MessageCard({ messages, userId }: {messages: [MessageDto], userId: string}) {
    return (
        <>
            {
                messages.map(el => {
                    return (
                        <div className="w-full h-fit flex flex-row">
                            <p className="h-full w-fit align-left">
                                {el.content}
                            </p>
                        </div>
                    )
                })
            }
        </>
    )
}