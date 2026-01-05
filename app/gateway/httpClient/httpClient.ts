import axios from "axios";

export class HttpClient {
    public async get<T>(url: string): Promise<T> {
        return axios.get<T>(url)
            .then(res => res.data)
            .catch(err => {throw new Error(`error sending request: ${err}`)})
    }

    public async post<T>(url: string, body: any): Promise<T> {
        return axios.post<T>(url, body)
            .then(res => res.data)
            .catch(err => {throw new Error(`error sending request: ${err}`)})
    }

    public async delete<T>(url: string): Promise<T> {
        return axios.delete<T>(url)
            .then(res => res.data)
            .catch(err => {throw new Error(`error sending request: ${err}`)})
    }

    public async patch<T>(url: string, body: any): Promise<T> {
        return axios.patch<T>(url, body)
            .then(res => res.data)
            .catch(err => {throw new Error(`error sending request: ${err}`)})
    }
}