export interface MessageResponseDto {
    uuid: string,
    sender_uuid: string,
    reciever_uuid: string,
    content: string,
    sent_at: Date
}