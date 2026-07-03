"use client";

import { useEffect } from "react";

import { me } from "@/services/auth.service";

import { useAuthStore } from "@/store/authStore";

export function useAuth() {

    const setUser = useAuthStore(

        state => state.setUser

    );

    useEffect(() => {

        async function loadUser() {

            try {

                const response = await me();

                setUser(response.data);

            }

            catch {

                setUser(null);

            }

        }

        loadUser();

    }, [setUser]);

}