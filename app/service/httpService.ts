import { HttpGateway } from "../gateway/httpGateway";
import { UserDto } from "../dto/userDto";
import { UserResponseDto } from "../dto/userResponseDto";
import { GroupDto } from "../dto/groupDto";
import { GroupResponseDto } from "../dto/groupResponseDto";
import { MessageDto } from "../dto/messageDto";
import { MessageResponseDto } from "../dto/messageResponseDto";

export class HttpService {
    httpGateway: HttpGateway;

    constructor() {
        this.httpGateway = new HttpGateway()
    }

    public async info(): Promise<boolean> {
        return this.httpGateway.info()
    }

    public async createUser(user: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.createUser(user)
    }

    public async getUsers(): Promise<UserResponseDto[]> {
        return this.httpGateway.getUsers()
    }

    public async getUser(userId: string): Promise<UserResponseDto> {
        return this.httpGateway.getUser(userId)
    }

    public async deleteUser(userId: string): Promise<UserResponseDto> {
        return this.httpGateway.deleteUser(userId)
    }

    public async updateUser(userId: string, newUser: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.updateUser(userId, newUser)
    }

    public async createGroup(group: GroupDto): Promise<GroupResponseDto> {
        return this.httpGateway.createGroup(group)
    }

    public async getGroups(): Promise<GroupResponseDto[]> {
        return this.httpGateway.getGroups()
    }

    public async getGroup(userId: string): Promise<GroupResponseDto> {
        return this.httpGateway.getGroup(userId)
    }

    public async deleteGroup(userId: string): Promise<GroupResponseDto> {
        return this.httpGateway.deleteGroup(userId)
    }

    public async updateGroup(groupId: string, newGroup: GroupDto): Promise<GroupResponseDto> {
        return this.httpGateway.updateGroup(groupId, newGroup)
    }

    public async sendMessage(message: MessageDto): Promise<MessageResponseDto> {
        return this.httpGateway.sendMessage(message)
    }

    public async getMessages(): Promise<MessageResponseDto[]> {
        return this.httpGateway.getMessages()
    }

    public async getMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpGateway.getMessage(messageId)
    }

    public async deleteMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpGateway.deleteMessage(messageId)
    }

    public async updateMessage(messageId: string, newMessage: MessageDto): Promise<MessageResponseDto> {
        return this.httpGateway.updateMessage(messageId, newMessage)
    }

    public async getUsersInGroup(groupId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.getUsersInGroup(groupId)
    }

    public async addUserToGroup(groupId: string, user: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.addUserToGroup(groupId, user)
    }

    public async removeUserToGroup(groupId: string, userId: string): Promise<UserResponseDto> {
        return this.httpGateway.removeUserToGroup(groupId, userId)
    }

    public async getConversations(userId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.getConversations(userId)
    }

    public async getConversation(userId: string, otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.getConversation(userId, otherUserId)
    }

    public async deleteConversation(userId: string, otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.deleteConversation(userId, otherUserId)
    }

    public async login(user: UserDto): Promise<boolean> {
        return this.httpGateway.login(user)
    }
}