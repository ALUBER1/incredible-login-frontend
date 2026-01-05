export interface Res<T> {
    response_code: number;
    data: T
}

export interface UserDto {
    uuid:      string;
    username:  string;
    url:       string;
}