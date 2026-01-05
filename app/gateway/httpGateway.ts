import { Res, UserDto } from "../model/dto/userDto";
import { HttpClient } from "./httpClient/httpClient";
import { env } from "../env"

export class HttpGateway {
    httpClient: HttpClient;

    constructor() {
        this.httpClient = new HttpClient();
    }

    public async getUsers(): Promise<UserDto[]> {
        return this.httpClient.get<UserDto[]>(`${env.BACKEND_URL}/users`)
            .then(res => res)
            .catch(err => {console.log(err);throw new Error(err)})
    }
}