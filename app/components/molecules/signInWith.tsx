import { container } from "@/app/classes/classes";

export default function SignInWith() {
    return (
        <div className={container()}>
            <h6 className="mt-3">Login con</h6>
            <div className="mt-6 flex flex-row gap-6">
                <a href="https://google.com"><img src="resources/google.png" alt="login with google" /></a>
                <a href="https://google.com"><img src="resources/github.png" alt="login with github" /></a>
            </div>
        </div>
    )
}