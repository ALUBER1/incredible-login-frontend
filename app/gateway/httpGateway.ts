import { UserResponseDto } from "../dto/userResponseDto";
import { HttpClient } from "./httpClient/httpClient";
import { env } from "../env"
import { UserDto } from "../dto/userDto";
import { GroupResponseDto } from "../dto/groupResponseDto";
import { GroupDto } from "../dto/groupDto";

export class HttpGateway {
    httpClient: HttpClient;

    constructor() {
        this.httpClient = new HttpClient();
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
}