import { BASE_URL } from "../../constant/general"
import type { API_RESPONSE } from "../../constant/type"
import type { ResponsePostAuthLogin } from "./dto"

const SERVICE_BASE_URL = `${BASE_URL}/auth`
export async function PostLogin(username: string, password: string): Promise<API_RESPONSE<ResponsePostAuthLogin>> {
    const url = `${SERVICE_BASE_URL}/login`
    const payload = {
        username,
        password
    }
    try {
        const res = await fetch(url, {
            method: "POST",
            body: JSON.stringify(payload)
        })
        const data = await res.json()
        if (!res.ok) {
            if (data) {
                throw new Error(data.message)
            }
            throw new Error("System Failure");
        }

        return data
    } catch (error) {
        throw error
    }
}