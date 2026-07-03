import api from "@/lib/axios";

export async function login(data: {

    email: string;

    password: string;

}) {

    const response = await api.post(

        "/auth/login",

        data

    );

    return response.data;

}

export async function register(data: {

    name: string;

    username: string;

    email: string;

    password: string;

}) {

    const response = await api.post(

        "/auth/register",

        data

    );

    return response.data;

}

export async function me() {

    const response = await api.get(

        "/auth/me"

    );

    return response.data;

}