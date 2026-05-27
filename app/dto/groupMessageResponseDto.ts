export interface GroupMessageResponseDto {
    uuid: string,
    user_sender_uuid: string,
    group_reciever_uuid: string,
    content: string,
    sent_at: Date
}