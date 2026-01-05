import { Res } from "@/app/model/dto/userDto";
import axios from "axios";

export class HttpClient {
    public async get<T>(url: string): Promise<T> {
        return axios.get<T>(url)
            .then(res => res.data)
            .catch(_ => {throw new Error("error sending request")})
    }

    public async post<T>(url: string, body: string): Promise<T> {
        return axios.post<T>(url, body)
            .then(res => res.data)
            .catch(_ => {throw new Error("error sending request")})
    }

    public async delete<T>(url: string): Promise<T> {
        return axios.delete<T>(url)
            .then(res => res.data)
            .catch(_ => {throw new Error("error sending request")})
    }

    public async patch<T>(url: string, body: string): Promise<T> {
        return axios.patch<T>(url, body)
            .then(res => res.data)
            .catch(_ => {throw new Error("error sending request")})
    }
}