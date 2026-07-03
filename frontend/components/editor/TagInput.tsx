"use client";

import { useState } from "react";

import { X } from "lucide-react";

interface Props{

tags:string[];

setTags:(tags:string[])=>void;

}

export default function TagInput({

tags,

setTags

}:Props){

const[input,setInput]=

useState("");

function addTag(){

const value=input.trim();

if(

!value||

tags.includes(value)

)return;

setTags([

...tags,

value

]);

setInput("");

}

return(

<div>

<div className="mb-3 flex flex-wrap gap-2">

{

tags.map(

tag=>(

<div

key={tag}

className="flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2"

>

{tag}

<button

onClick={()=>{

setTags(

tags.filter(

t=>t!==tag

)

);

}}

>

<X

size={15}

/>

</button>

</div>

)

)

}

</div>

<input

className="w-full rounded-xl border p-3"

placeholder="Press Enter to add tags"

value={input}

onChange={(e)=>

setInput(

e.target.value

)

}

onKeyDown={(e)=>{

if(

e.key==="Enter"

){

e.preventDefault();

addTag();

}

}}

/>

</div>

);

}