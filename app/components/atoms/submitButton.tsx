export default function SubmitButton({ children, callback }: {children: string, callback: () => void}) {
    return (
        <button type="button" onClick={callback}>
            {children}
        </button>
    )
}