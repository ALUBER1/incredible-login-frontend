import { messageRecievedClass, messageSentClass } from "@/app/classes/classes";

export default function MessageCard({ message, sent }: { message: string, sent: boolean }) {
    const tmp: string = sent? messageSentClass() : messageRecievedClass();
    const temp: string = sent? "justify-end" : ""
    
    return (
        <div className={`w-full h-fit flex flex-row ${temp}`}>
            <p className={tmp}>
                {message}
            </p>
        </div>
    )
}