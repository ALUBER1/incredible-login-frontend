import { UserResponseDto } from "../dto/userResponseDto";
import { HttpClient } from "./httpClient/httpClient";
import { env } from "../env"
import { UserDto } from "../dto/userDto";
import { GroupResponseDto } from "../dto/groupResponseDto";
import { GroupDto } from "../dto/groupDto";
import { MessageDto } from "../dto/messageDto";
import { MessageResponseDto } from "../dto/messageResponseDto";

export class HttpGateway {
    httpClient: HttpClient;

    constructor() {
        this.httpClient = new HttpClient();
    }

    public async info(accessToken: string): Promise<boolean> {
        return this.httpClient.get<string>(`${env.BACKEND_URL}/info`, accessToken)
            .then(_ => true)
            .catch(_ => false)
    }

    public async createUser(user: UserDto, accessToken: string): Promise<string> {
        return this.httpClient.post<{access_token: string}>(`${env.BACKEND_URL}/users`, user, accessToken)
            .then(res => res.access_token)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getUsers(accessToken: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/users`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getUser(userId: string, accessToken: string): Promise<UserResponseDto> {
        return this.httpClient.get<UserResponseDto>(`${env.BACKEND_URL}/users/${userId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async deleteUser(userId: string, accessToken: string): Promise<UserResponseDto> {
        return this.httpClient.delete<UserResponseDto>(`${env.BACKEND_URL}/users/${userId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async updateUser(userId: string, newUser: UserDto, accessToken: string): Promise<UserResponseDto> {
        return this.httpClient.patch<UserResponseDto>(`${env.BACKEND_URL}/users/${userId}`, newUser, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async createGroup(user: GroupDto, accessToken: string): Promise<GroupResponseDto> {
        return this.httpClient.post<GroupResponseDto>(`${env.BACKEND_URL}/groups`, user, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getGroups(accessToken: string): Promise<GroupResponseDto[]> {
        return this.httpClient.get<GroupResponseDto[]>(`${env.BACKEND_URL}/groups`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getGroup(groupId: string, accessToken: string): Promise<GroupResponseDto> {
        return this.httpClient.get<GroupResponseDto>(`${env.BACKEND_URL}/groups/${groupId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async deleteGroup(groupId: string, accessToken: string): Promise<GroupResponseDto> {
        return this.httpClient.delete<GroupResponseDto>(`${env.BACKEND_URL}/groups/${groupId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async updateGroup(groupId: string, newGroup: GroupDto, accessToken: string): Promise<GroupResponseDto> {
        return this.httpClient.patch<GroupResponseDto>(`${env.BACKEND_URL}/groups/${groupId}`, newGroup, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async sendMessage(user: MessageDto, accessToken: string): Promise<MessageResponseDto> {
        return this.httpClient.post<MessageResponseDto>(`${env.BACKEND_URL}/messages`, user, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getMessages(accessToken: string): Promise<MessageResponseDto[]> {
        return this.httpClient.get<MessageResponseDto[]>(`${env.BACKEND_URL}/messages`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getMessage(messageId: string, accessToken: string): Promise<MessageResponseDto> {
        return this.httpClient.get<MessageResponseDto>(`${env.BACKEND_URL}/messages/${messageId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async deleteMessage(messageId: string, accessToken: string): Promise<MessageResponseDto> {
        return this.httpClient.delete<MessageResponseDto>(`${env.BACKEND_URL}/messages/${messageId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async updateMessage(groupId: string, newMessage: MessageDto, accessToken: string): Promise<MessageResponseDto> {
        return this.httpClient.patch<MessageResponseDto>(`${env.BACKEND_URL}/messages/${groupId}`, newMessage, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getUsersInGroup(groupId: string, accessToken: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/groups/${groupId}/users`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async addUserToGroup(groupId: string, user: UserDto, accessToken: string): Promise<UserResponseDto> {
        return this.httpClient.post<UserResponseDto>(`${env.BACKEND_URL}/groups/${groupId}/users`, user, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async removeUserToGroup(groupId: string, userId: string, accessToken: string): Promise<UserResponseDto> {
        return this.httpClient.delete<UserResponseDto>(`${env.BACKEND_URL}/groups/${groupId}/users/${userId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getConversations(userId: string, accessToken: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/conversations/${userId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async getConversation(userId: string, otherUserId: string, accessToken: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/conversations/${userId}/${otherUserId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async deleteConversation(userId: string, otherUserId: string, accessToken: string): Promise<UserResponseDto[]> {
        return this.httpClient.delete<UserResponseDto[]>(`${env.BACKEND_URL}/conversations/${userId}/${otherUserId}`, accessToken)
            .then(res => res)
            .catch(err => {console.log(err.message);throw err})
    }

    public async login(user: UserDto): Promise<string | null> {
        return this.httpClient.post<{access_token: string}>(`${env.BACKEND_URL}/login`, user, "")
            .then(res => res.access_token)
            .catch(_ => null)
    }
}