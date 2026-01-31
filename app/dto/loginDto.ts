import { UserResponseDto } from "./userResponseDto";

export default interface LoginDto {
    access_token: string,
    user: UserResponseDto
}