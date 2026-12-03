export function sectionClass(): string {
    return `
        w-[70%] 
        h-[80%] 
        flex 
        flex-col 
        bg-(--form-bg-color)
        rounded-2xl 
        items-center
        justify-center
        p-10
        gap-10
    `
}

export function inputFieldClass(): string {
    return `
        bg-(--input-color) 
        mt-10 
        w-full
        rounded-md 
        h-[3em] 
        outline-none 
        pl-3 
        pr-3
        border-transparent
        focus:border-b-(--focus-color)
    `
}

export function loginButtonClass(): string {
    return `
        cursor-pointer
        w-full 
        hover:bg-(--input-color)
        transition-all
        ease-in-out
        duration-300
        rounded-md 
        h-[3em]
        border-1
    `
}

export function invalidInputClass(): string {
    return `
        bg-(--input-color) 
        w-full
        mt-10 
        rounded-md 
        h-[3em] 
        outline-none 
        pl-3 
        pr-3
        border-3
        border-[#ff0000]
    `
}

export function container(): string {
    return `
        flex 
        flex-col 
        justify-center 
        items-center
        w-[50%]
        h-fit
    `
}

export function conversationCard() {
    return `
        border-2
        rounded-2xl
        w-full
        h-[3em]
        flex
        flex-row
        pl-[20px]
        pr-[20px]
        items-center
        text-xl
        justify-between
        bg-(--background-color)
        cursor-pointer
    `
}

export function logoutButtonClass() {
    return `
        absolute
        w-fit
        h-fit
        right-[0%]
        bg-(--form-bg-color)
        p-4
        rounded-2xl
        border-2
        m-4
        cursor-pointer
    `
}

export function messageRecievedClass() {
    return `
        h-full 
        w-fit 
        align-left 
        bg-(--background-color) 
        text-white
        px-6
        py-3
        rounded-2xl
        rounded-bl-none
    `
}

export function messageSentClass() {
    return `
        h-full 
        w-fit 
        align-right 
        bg-(--background-color) 
        text-white
        px-6
        py-3
        rounded-2xl
        rounded-br-none
    `
}

export function messageSectionClass() {
    return `
        w-[70%] 
        h-[80%] 
        flex 
        flex-col 
        bg-(--form-bg-color)
        rounded-2xl 
        items-center
    `
}

export function messageTitleContainer() {
    return `
        w-full 
        h-fit 
        py-10 
        justify-center 
        items-center
        flex 
        border-2 
        rounded-t-2xl
    `
}

export function messageInputClass() {
    return `
        w-[90%]
        bg-(--input-color) 
        m-5 
        rounded-md 
        h-[3em] 
        outline-none 
        pl-3 
        pr-3
        border-transparent
        focus:border-b-(--focus-color)
    `
}

export function sendMessageButtonClass() {
    return `
        cursor-pointer
        w-[10%] 
        hover:bg-(--input-color)
        transition-all
        ease-in-out
        duration-300
        rounded-md 
        h-[3em]
        border-1
        m-5
        ml-0
    `
}

export function homeButtonClass() {
    return `
        absolute
        w-fit
        h-fit
        right-[0%]
        bg-(--form-bg-color)
        p-4
        rounded-2xl
        border-2
        m-4
        cursor-pointer
        top-20
    `
}

export function backButtonClass() {
    return `
        cursor-pointer
        hover:bg-(--focus-color)
        p-2
        rounded-4xl
        w-[52px]
        h-[52px]
    `
}

export function createButtonContainerClass() {
    return `
        absolute 
        right-[5%] 
        bottom-[5%] 
        flex 
        flex-col 
        gap-4
        justify-center
        items-end
    `
}
    
export function createButtonClass() {
    return `
        w-[25px]
        bg-(--form-bg-color)
        h-[25px]
        cursor-pointer
        md-35
        cursor-pointer
        flex
        justify-center
        items-center
        rounded-4xl
        border-2
        p-6
        transition-transform
        duration-300
    `
}

export function createChatOverlayClass() {
    return `
        absolute
        w-[90%]
        h-[80%]
        border-2
        rounded-2xl
        bg-(--form-bg-color)
    `
}

export function chatButtonsClass() {
    return `
        w-fit
        h-fit
        bg-(--form-bg-color)
        h-[25px]
        cursor-pointer
        md-35
        cursor-pointer
        flex
        justify-center
        items-center
        rounded-4xl
        border-2
        p-2
    `
}