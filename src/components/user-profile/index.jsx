import { useState } from "react";
import { useGlobalContext } from "../../context/GlobalState";
import Button from "../button";

function Profile() {
    const { user } = useGlobalContext()
    const[open,setOpen] = useState(false)
    const firstLetter = user.data.userName.charAt(0)
    
    return (
        <>
            <div className="w-12 h-12 rounded-full text-4xl text-center border border-orange-500  bg-[#FFFDD0] px-2 ">
                <Button onClick={()=>setOpen(true)}>
                    {firstLetter}
                </Button>
            
            </div>
            {open && (
                <div className="w-20 h-20 ">

                </div>
            )}
            {/* {user && (
                <>
                    <div>{user.data.userName}</div>
                    <div>{user.data.email}</div>
                </>
            )} */}

        </>
    )
}
export default Profile;