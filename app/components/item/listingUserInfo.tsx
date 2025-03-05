import {UserType} from "@/app/models/User";
import React from "react";
import Image from "next/image";
import {User} from "lucide-react";


export default function ListingUserInfo({user, title}: { user: UserType | null, title: string}) {
    return (
        <div className="bg-bg rounded-[20px] shadow-neumorph p-5 mb-5">
            <h2 className="text-xl mb-4 font-medium">{title}</h2>
            <div className="flex items-center gap-4">
                <div
                    className="w-12 h-12 md:w-16 md:h-16 relative overflow-hidden rounded-full shadow-neumorph items-center justify-center">
                    {user?.icon ? (
                        <Image
                            src={user.icon}
                            alt="ユーザーアイコン"
                            width={160}
                            height={160}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <User className="w-6 h-6 md:w-8 md:h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-text"/>
                    )}
                </div>
                <div>
                    <p className="font-medium mb-1">{user?.username}</p>
                </div>
            </div>
        </div>
    )
}