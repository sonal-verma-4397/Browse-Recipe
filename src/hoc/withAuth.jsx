import { useEffect } from "react"
import { useGlobalContext } from "../context/GlobalState"
import { useNavigate } from "react-router"


export function withAuth(Component) {
    return function () {
        const { user, setUser } = useGlobalContext()
        const navigator = useNavigate()
        async function getMe() {
            const res = await fetch("http://localhost:8000/auth/me", {
                credentials: "include"
            })
            const data = await res.json()
            console.log(data);
            setUser(data) 
        }
        useEffect(() => {
            // getMe()
        }, [])
        console.log(user)
        // if (!user) {
        //     return (
        //         <>
        //             <span>you are not authenticated user</span>
        //         </>
        //     )
        // }
        return (
            <>
                <Component />
            </>
        )
    }
}

