import { HttpGateway } from "../gateway/httpGateway";
import { Res, UserDto } from "../model/dto/userDto";

export class HttpService {
    httpGateway: HttpGateway;

    constructor() {
        this.httpGateway = new HttpGateway()
    }

    public async getUsers(): Promise<UserDto[]> {
        return this.httpGateway.getUsers()
    }
}