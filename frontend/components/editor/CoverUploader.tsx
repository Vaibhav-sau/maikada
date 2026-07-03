"use client";

import { UploadCloud } from "lucide-react";

interface Props {

    file: File | null;

    onChange: (file: File) => void;

}

export default function CoverUploader({

    file,

    onChange

}: Props) {

    return (

        <label
            className="group flex h-72 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-violet-500 hover:bg-violet-50"
        >

            <input

                hidden

                type="file"

                accept="image/*"

                onChange={(e)=>{

                    if(

                        e.target.files?.length

                    ){

                        onChange(

                            e.target.files[0]

                        );

                    }

                }}

            />

            {

                file

                ?

                <img

                    src={

                        URL.createObjectURL(

                            file

                        )

                    }

                    className="h-full w-full rounded-3xl object-cover"

                />

                :

                <>

                    <UploadCloud

                        className="mb-6 h-14 w-14 text-violet-500"

                    />

                    <h3 className="text-2xl font-bold">

                        Upload Cover Image

                    </h3>

                    <p className="mt-2 text-slate-500">

                        PNG, JPG up to 5 MB

                    </p>

                </>

            }

        </label>

    );

}