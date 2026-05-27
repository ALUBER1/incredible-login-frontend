import TitleText from "../atoms/titleText";
import { messageTitleContainer } from "@/app/classes/classes";

export default function MessageTitle({title}: {title: string}) {

    return (
        <div onClick={() => alert("TO DO!!")} className={messageTitleContainer()}>
            <TitleText>{title}</TitleText>
        </div>
    )
}