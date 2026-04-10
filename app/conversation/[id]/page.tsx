import { messageSectionClass } from "@/app/classes/classes";
import MessageUsername from "@/app/components/molecules/messageUsername";
import MessageList from "@/app/components/molecules/messageList";
import MessageInput from "@/app/components/molecules/messageInput";

export default async function Conversation({params}: {params: {id: string}}) {
    const { id } = await params;

    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className={messageSectionClass()}>
                <MessageUsername userId={id} />
                <MessageList id={id} />
                <MessageInput id={id} callback={callback}/>
            </div>
        </div>
    )
}