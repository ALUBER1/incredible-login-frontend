import { loginFormClass } from "@/app/classes/classes"
import InputField from "../atoms/inputField"

export default function LoginForm() {
    return ( 
        <div className={loginFormClass()}>
            <InputField></InputField>
            <InputField></InputField>
        </div>
    )
}