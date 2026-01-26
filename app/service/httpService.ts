import { HttpGateway } from "../gateway/httpGateway";
import { UserDto } from "../dto/userDto";
import { UserResponseDto } from "../dto/userResponseDto";
import { GroupDto } from "../dto/groupDto";
import { GroupResponseDto } from "../dto/groupResponseDto";
import { MessageDto } from "../dto/messageDto";
import { MessageResponseDto } from "../dto/messageResponseDto";

export class HttpService {
    httpGateway: HttpGateway;
    accessToken: string;

    constructor() {
        this.httpGateway = new HttpGateway()
        this.accessToken = ''
    }

    public setToken(token: string): void {
        this.accessToken = token;
        localStorage.setItem("ACCESS_TOKEN", token)
    }

    public async info(): Promise<boolean> {
        return this.httpGateway.info(this.accessToken)
    }

    public async createUser(user: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.createUser(user, this.accessToken)
    }

    public async getUsers(): Promise<UserResponseDto[]> {
        return this.httpGateway.getUsers(this.accessToken)
    }

    public async getUser(userId: string): Promise<UserResponseDto> {
        return this.httpGateway.getUser(userId, this.accessToken)
    }

    public async deleteUser(userId: string): Promise<UserResponseDto> {
        return this.httpGateway.deleteUser(userId, this.accessToken)
    }

    public async updateUser(userId: string, newUser: UserDto): Promise<UserResponseDto> {
        return this.httpGateway.updateUser(userId, newUser, this.accessToken)
    }

    public async createGroup(group: GroupDto): Promise<GroupResponseDto> {
        return this.httpGateway.createGroup(group, this.accessToken)
    }

    public async getGroups(): Promise<GroupResponseDto[]> {
        return this.httpGateway.getGroups(this.accessToken)
    }

    public async getGroup(userId: string): Promise<GroupResponseDto> {
        return this.httpGateway.getGroup(userId, this.accessToken)
    }

    public async deleteGroup(userId: string): Promise<GroupResponseDto> {
        return this.httpGateway.deleteGroup(userId, this.accessToken)
    }

    public async updateGroup(groupId: string, newGroup: GroupDto): Promise<GroupResponseDto> {
        return this.httpGateway.updateGroup(groupId, newGroup, this.accessToken)
    }

    public async sendMessage(message: MessageDto): Promise<MessageResponseDto> {
        return this.httpGateway.sendMessage(message, this.accessToken)
    }

    public async getMessages(): Promise<MessageResponseDto[]> {
        return this.httpGateway.getMessages(this.accessToken)
    }

    public async getMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpGateway.getMessage(messageId, this.accessToken)
    }

    public async deleteMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpGateway.deleteMessage(messageId, this.accessToken)
    }

    public async updateMessage(messageId: string, newMessage: MessageDto): Promise<MessageResponseDto> {
        return this.httpGateway.updateMessage(messageId, newMessage, this.accessToken)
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

    public async getConversations(userId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.getConversations(userId, this.accessToken)
    }

    public async getConversation(userId: string, otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.getConversation(userId, otherUserId, this.accessToken)
    }

    public async deleteConversation(userId: string, otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpGateway.deleteConversation(userId, otherUserId, this.accessToken)
    }

    public async login(user: UserDto): Promise<string | null> {
        return this.httpGateway.login(user)
    }
}
