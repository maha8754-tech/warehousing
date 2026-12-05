"use client"

import { createContext , useContext , useState , useEffect } from "react"
import { useRouter } from "next/navigation"

const AuthContext = createContext(null)

const API_URL = process.env.NEXT_PUBLIC_API_URL

export function AuthProvider({ children }){
    const [user , setUser] = useState(null)
    const [loading , setLoading] = useState(true)

    const fetchCurrentUser = async(token) => {
        try {
            const response = await fetch(
                `${API_URL}/api/Account/me`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            )
            const text = await response.text()
            const result = text? JSON.parse(text):{}
            if (!response.ok) {
                localStorage.removeItem("token")
                setUser(null)
                return false
            }

            setUser(result.data)

            return true
        } catch (error) {
            console.error("Get user error:" , error)
            setUser(null)
            return false
        }
    }
    useEffect(() =>{
        const initializeAuth = async () => {
            const token = localStorage.getItem("token")

            if (token) {
                await fetchCurrentUser(token)
            }
            setLoading(false)
        }
        initializeAuth()
    } , [])

    const login = async (token) => {
        localStorage.setItem("token", result.token)
        const success = await fetchCurrentUser(token)
        return success
    }

    const logout = () => {
        localStorage.removeItem("token")

        setUser(null)
        
    }

    return(
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                fetchCurrentUser
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        )
    }
    return context
}