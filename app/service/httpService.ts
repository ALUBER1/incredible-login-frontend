import { HttpGateway } from "../gateway/httpGateway";
import { UserDto } from "../dto/userDto";
import { UserResponseDto } from "../dto/userResponseDto";
import { GroupDto } from "../dto/groupDto";
import { GroupResponseDto } from "../dto/groupResponseDto";

export class HttpService {
    httpGateway: HttpGateway;

    constructor() {
        this.httpGateway = new HttpGateway()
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
}