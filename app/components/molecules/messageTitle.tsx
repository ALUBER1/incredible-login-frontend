import BackButton from "../atoms/backButton";
import TitleText from "../atoms/titleText";
import { messageTitleContainer } from "@/app/classes/classes";

export default function MessageTitle({title, callback}: {title: string, callback: () => void}) {

    return (
        <div className={messageTitleContainer()}>
            <div className="h-full w-full flex justify-start pl-10">
                <BackButton callback={callback} />
            </div>
            <div className="absolute">
                <TitleText onClick={() => alert("TO DO!!")}>{title}</TitleText>
            </div>
        </div>
    )
}