import { HttpGateway } from "../gateway/httpGateway";
import { UserDto } from "../dto/userDto";
import { UserResponseDto } from "../dto/userResponseDto";
import { GroupDto } from "../dto/groupDto";
import { GroupResponseDto } from "../dto/groupResponseDto";
import { MessageDto } from "../dto/messageDto";
import { MessageResponseDto } from "../dto/messageResponseDto";
import LoginDto from "../dto/loginDto";
import { GroupMessageResponseDto } from "../dto/groupMessageResponseDto";
import { GroupMessageDto } from "../dto/groupMessageDto";

export class HttpService {
    httpGateway: HttpGateway;
    accessToken: string;
    userUuid: string;

    constructor() {
        this.httpGateway = new HttpGateway()
        
        if (typeof localStorage !== "undefined") {
            this.accessToken = localStorage.getItem("ACCESS_TOKEN") ?? ''
            this.userUuid = localStorage.getItem("USER_ID") ?? ''
        } else {
            this.accessToken = ''
            this.userUuid = ''
        }
    }

    public setInfo(token: string, userUuid: string): void {
        this.accessToken = token;
        this.userUuid = userUuid;
        localStorage.setItem("ACCESS_TOKEN", token)
        localStorage.setItem("USER_ID", userUuid)
    }

    public getUuid(): string {
        return this.userUuid
    }

    public async info(): Promise<boolean> {
        return this.httpGateway.info(this.accessToken)
    }

    public async createUser(user: UserDto): Promise<LoginDto> {
        return this.httpGateway.createUser(user, this.accessToken)
    }

    public async getUsers(): Promise<UserResponseDto[]> {
        return this.httpGateway.getUsers(this.accessToken)
    }

    public async getUser(userId: string): Promise<UserResponseDto> {
        return this.httpGateway.getUser(userId, this.accessToken)
    }

    public async deleteUser(): Promise<UserResponseDto> {
        return this.httpGateway.deleteUser(this.userUuid, this.accessToken)
    }

    public async updateUser(newUser: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.updateUser(this.userUuid, newUser, this.accessToken)
    }

    public async createGroup(group: GroupDto): Promise<GroupResponseDto> {
        return this.httpGateway.createGroup(group, this.accessToken)
    }

    public async getGroups(): Promise<GroupResponseDto[]> {
        return this.httpGateway.getGroups(this.accessToken)
    }

    public async getGroup(groupId: string): Promise<GroupResponseDto> {
        return this.httpGateway.getGroup(groupId, this.accessToken)
    }

    public async deleteGroup(groupId: string): Promise<GroupResponseDto> {
        return this.httpGateway.deleteGroup(groupId, this.accessToken)
    }

    public async updateGroup(groupId: string, newGroup: GroupDto): Promise<GroupResponseDto> {
        return this.httpGateway.updateGroup(groupId, newGroup, this.accessToken)
    }

    public async sendMessage(message: MessageDto | null): Promise<MessageResponseDto> {
        return this.httpGateway.sendMessage(message, this.accessToken, this.userUuid)
    }

    public async getMessages(): Promise<MessageResponseDto[]> {
        return this.httpGateway.getMessages(this.accessToken, this.userUuid)
    }

    public async getMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpGateway.getMessage(messageId, this.userUuid, this.accessToken)
    }

    public async deleteMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpGateway.deleteMessage(messageId, this.userUuid, this.accessToken)
    }

    public async updateMessage(messageId: string, newMessage: MessageDto): Promise<MessageResponseDto> {
        return this.httpGateway.updateMessage(messageId, this.userUuid, newMessage, this.accessToken)
    }

    public async getUsersInGroup(groupId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.getUsersInGroup(groupId, this.accessToken)
    }

    public async addUserToGroup(groupId: string, user: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.addUserToGroup(groupId, user, this.accessToken)
    }

    public async removeUserToGroup(groupId: string, userId: string): Promise<UserResponseDto> {
        return this.httpGateway.removeUserToGroup(groupId, userId, this.accessToken)
    }

    public async getConversations(): Promise<UserResponseDto[]> {
        return this.httpGateway.getConversations(this.userUuid, this.accessToken)
    }

    public async getConversation(otherUserId: string): Promise<MessageResponseDto[]> {
        return this.httpGateway.getConversation(this.userUuid, otherUserId, this.accessToken)
    }

    public async deleteConversation(otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.deleteConversation(this.userUuid, otherUserId, this.accessToken)
    }

    public async login(user: UserDto): Promise<LoginDto> {
        return this.httpGateway.login(user)
    }

    public async getUsersGroups(): Promise<GroupResponseDto[]> {
        return this.httpGateway.getUsersGroups(this.userUuid, this.accessToken)
    }

    public async getGroupMessages(groupId: string): Promise<GroupMessageResponseDto[]> {
        return this.httpGateway.getGroupMessages(groupId, this.accessToken)
    }

    public async sendGroupMessage(groupId: string, message: GroupMessageDto): Promise<GroupMessageResponseDto> {
        return this.httpGateway.sendGroupMessage(groupId, message, this.accessToken)
    }
}
