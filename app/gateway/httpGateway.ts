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

    public async info(): Promise<boolean> {
        return this.httpClient.get<string>(`${env.BACKEND_URL}/info`)
            .then(_ => true)
            .catch(_ => false)
    }

    public async createUser(user: UserDto): Promise<UserResponseDto> {
        return this.httpClient.post<UserResponseDto>(`${env.BACKEND_URL}/users`, user)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getUsers(): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/users`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getUser(userId: string): Promise<UserResponseDto> {
        return this.httpClient.get<UserResponseDto>(`${env.BACKEND_URL}/users/${userId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async deleteUser(userId: string): Promise<UserResponseDto> {
        return this.httpClient.delete<UserResponseDto>(`${env.BACKEND_URL}/users/${userId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async updateUser(userId: string, newUser: UserDto): Promise<UserResponseDto> {
        return this.httpClient.patch<UserResponseDto>(`${env.BACKEND_URL}/users/${userId}`, newUser)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async createGroup(user: GroupDto): Promise<GroupResponseDto> {
        return this.httpClient.post<GroupResponseDto>(`${env.BACKEND_URL}/groups`, user)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getGroups(): Promise<GroupResponseDto[]> {
        return this.httpClient.get<GroupResponseDto[]>(`${env.BACKEND_URL}/groups`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getGroup(groupId: string): Promise<GroupResponseDto> {
        return this.httpClient.get<GroupResponseDto>(`${env.BACKEND_URL}/groups/${groupId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async deleteGroup(groupId: string): Promise<GroupResponseDto> {
        return this.httpClient.delete<GroupResponseDto>(`${env.BACKEND_URL}/groups/${groupId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async updateGroup(groupId: string, newGroup: GroupDto): Promise<GroupResponseDto> {
        return this.httpClient.patch<GroupResponseDto>(`${env.BACKEND_URL}/groups/${groupId}`, newGroup)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async sendMessage(user: MessageDto): Promise<MessageResponseDto> {
        return this.httpClient.post<MessageResponseDto>(`${env.BACKEND_URL}/messages`, user)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getMessages(): Promise<MessageResponseDto[]> {
        return this.httpClient.get<MessageResponseDto[]>(`${env.BACKEND_URL}/messages`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpClient.get<MessageResponseDto>(`${env.BACKEND_URL}/messages/${messageId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async deleteMessage(messageId: string): Promise<MessageResponseDto> {
        return this.httpClient.delete<MessageResponseDto>(`${env.BACKEND_URL}/messages/${messageId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async updateMessage(groupId: string, newMessage: MessageDto): Promise<MessageResponseDto> {
        return this.httpClient.patch<MessageResponseDto>(`${env.BACKEND_URL}/messages/${groupId}`, newMessage)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getUsersInGroup(groupId: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/groups/${groupId}/users`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async addUserToGroup(groupId: string, user: UserDto): Promise<UserResponseDto> {
        return this.httpClient.post<UserResponseDto>(`${env.BACKEND_URL}/groups/${groupId}/users`, user)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async removeUserToGroup(groupId: string, userId: string): Promise<UserResponseDto> {
        return this.httpClient.delete<UserResponseDto>(`${env.BACKEND_URL}/groups/${groupId}/users/${userId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getConversations(userId: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/conversations/${userId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async getConversation(userId: string, otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpClient.get<UserResponseDto[]>(`${env.BACKEND_URL}/conversations/${userId}/${otherUserId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async deleteConversation(userId: string, otherUserId: string): Promise<UserResponseDto[]> {
        return this.httpClient.delete<UserResponseDto[]>(`${env.BACKEND_URL}/conversations/${userId}/${otherUserId}`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }

    public async login(user: UserDto): Promise<boolean> {
        return this.httpClient.post<any>(`${env.BACKEND_URL}/login`, user)
            .then(_ => true)
            .catch(_ => false)
    }
}