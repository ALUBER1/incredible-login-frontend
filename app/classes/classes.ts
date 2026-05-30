export function sectionClass(): string {
    return `
        w-[70%] 
        h-[80%] 
        flex 
        flex-col 
        bg-(--form-bg-color)
        rounded-2xl 
        items-center
        p-10
    `
}

export function inputFieldClass(): string {
    return `
        bg-(--input-color) 
        w-[50%] 
        mt-10 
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
        w-[50%] 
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
        w-[50%] 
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
        w-full 
        justify-center 
        items-center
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
        w-[50px]
        h-[50px]
        right-30
        bottom-30
        bg-(--form-bg-color)
        rounded-4xl
        border-2
        cursor-pointer
        flex
        justify-center
        items-center
        
    `
}

export function createButtonClass() {
    return `
        w-[25px]
        h-[25px]
        cursor-pointer
        md-35
    `
}