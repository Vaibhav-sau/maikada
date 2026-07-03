"use client";

import { useAuth } from "@/hooks/useAuth";

export default function ClientProvider({

    children

}: {

    children: React.ReactNode

}) {

    useAuth();

    return children;

}