"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    Search,
    Menu,
    X,
    PenSquare
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { useAuthStore } from "@/store/authStore";

export default function Navbar() {

    const user = useAuthStore(
        state => state.user
    );

    const [open, setOpen] = useState(false);

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {

        function handleScroll() {

            setScrolled(

                window.scrollY > 20

            );

        }

        window.addEventListener(

            "scroll",

            handleScroll

        );

        return () =>

            window.removeEventListener(

                "scroll",

                handleScroll

            );

    }, []);

    return (

        <motion.header

            initial={{

                y: -80

            }}

            animate={{

                y: 0

            }}

            transition={{

                duration: .5

            }}

            className={`

fixed

top-0

left-0

z-50

w-full

transition-all

${

scrolled

?

"backdrop-blur-xl bg-white/80 shadow-lg"

:

"bg-transparent"

}

`}

        >

            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

                <Link

                    href="/"

                    className="text-3xl font-black tracking-tight"

                >

                    Maikada

                </Link>

                <div className="hidden items-center gap-8 lg:flex">

                    <Link href="/">

                        Home

                    </Link>

                    <Link href="/blogs">

                        Blogs

                    </Link>

                    <Link href="/about">

                        About

                    </Link>

                    <Link href="/contact">

                        Contact

                    </Link>

                </div>

                <div className="hidden items-center gap-4 lg:flex">

                    <button>

                        <Search />

                    </button>

                    {

                        user

                        ?

                        <>

                            <Button

                                asChild

                            >

                                <Link

                                    href="/dashboard/create"

                                >

                                    <PenSquare className="mr-2 h-4 w-4"/>

                                    Write

                                </Link>

                            </Button>

                            <Link

                                href="/dashboard"

                            >

                                <img

                                    src={

                                        user.avatar ||

                                        "https://ui-avatars.com/api/?name="+

                                        encodeURIComponent(

                                            user.name

                                        )

                                    }

                                    className="h-11 w-11 rounded-full"

                                />

                            </Link>

                        </>

                        :

                        <>

                            <Button

                                variant="ghost"

                                asChild

                            >

                                <Link

                                    href="/login"

                                >

                                    Login

                                </Link>

                            </Button>

                            <Button

                                asChild

                            >

                                <Link

                                    href="/register"

                                >

                                    Get Started

                                </Link>

                            </Button>

                        </>

                    }

                </div>

                <button

                    className="lg:hidden"

                    onClick={()=>

                        setOpen(

                            !open

                        )

                    }

                >

                    {

                        open

                        ?

                        <X/>

                        :

                        <Menu/>

                    }

                </button>

            </div>

            {

                open &&

                <motion.div

                    initial={{

                        opacity:0,

                        y:-20

                    }}

                    animate={{

                        opacity:1,

                        y:0

                    }}

                    className="space-y-4 border-t bg-white p-6 lg:hidden"

                >

                    <Link

                        href="/"

                    >

                        Home

                    </Link>

                    <Link

                        href="/blogs"

                    >

                        Blogs

                    </Link>

                    <Link

                        href="/about"

                    >

                        About

                    </Link>

                    <Link

                        href="/contact"

                    >

                        Contact

                    </Link>

                </motion.div>

            }

        </motion.header>

    );

}