"use client"

import Button from "@/shared/components/ui/button/page";
import Input from "@/shared/components/ui/input/page";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { HomeSchema } from "../schema/page";
import { useState } from "react";

export function HomeForm() {
    const [output, setOutput] = useState([]);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(HomeSchema),
        defaultValues: {
            nama: "",
            email: "",
        }
    })
    
    const onSubmit = (data) => {
        setOutput((prev) => [...prev, data ]);
        reset()
    }
    return (
        <>
        {output.length > 0 ? 
        <ol className="bg-black rounded-2xl p-3 shadow-2xl shadow-gray-500 list-decimal pl-10">
            {output.map((item, index) => (
                <li key={index} className="font-bold text-white">
                    {item.nama} - {item.email}
                </li>
            ))}
        </ol>
        :
        <span></span>
        }
        <form onSubmit={handleSubmit(onSubmit)} className="p-3 rounded-2xl shadow-2xl bg-white" >
            <Input {...register('nama')} label="Nama" name="nama" req="*" error={errors.nama?.message} />
            <Input {...register('email')} label="Email" name="email" req="*" error={errors.email?.message} />
            
            <Button type="submit" value="Submit" />
        </form>


        </>
    )
}