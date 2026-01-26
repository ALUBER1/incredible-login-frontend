import axios from "axios";

export class HttpClient {
    public async get<T>(url: string, accessToken: string): Promise<T> {
        return axios.get<T>(url, {headers: {Authorization: `Bearer ${accessToken}`}})
            .then(res => res.data)
            .catch(err => {
                throw err
            })
    }

    public async post<T>(url: string, body: any, accessToken: string): Promise<T> {
        return axios.post<T>(url, body, {headers: {Authorization: `Bearer ${accessToken}`}})
            .then(res => res.data)
            .catch(err => {
                throw err
            })
    }

    public async delete<T>(url: string, accessToken: string): Promise<T> {
        return axios.delete<T>(url, {headers: {Authorization: `Bearer ${accessToken}`}})
            .then(res => res.data)
            .catch(err => {
                throw err
            })
    }

    public async patch<T>(url: string, body: any, accessToken: string): Promise<T> {
        return axios.patch<T>(url, body, {headers: {Authorization: `Bearer ${accessToken}`}})
            .then(res => res.data)
            .catch(err => {
                throw err
            })
    }
}