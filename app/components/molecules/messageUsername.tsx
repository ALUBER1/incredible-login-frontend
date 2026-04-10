import TitleText from "../atoms/titleText";
import { messageTitleContainer } from "@/app/classes/classes";

export default function MessageUsername({username}: {username: string}) {

    return (
        <div onClick={() => alert("TO DO!!")} className={messageTitleContainer()}>
            <TitleText>{username}</TitleText>
        </div>
    )
}