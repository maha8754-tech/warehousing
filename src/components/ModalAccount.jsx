"use client"

import { CircleQuestionMark, Settings, User, XCircle } from "lucide-react"
import { useState } from "react"

export default function Modal({modalOpen , setModalOpen , tabModal , setTabModal}) {
    // const [tabModal , setTabModal] = useState("")
    return(
        <>
            {modalOpen &&(
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50">
                    <div className="grid grid-cols-1 bg-blue-200/70 w-180 h-100 rounded-2xl">
                        <header>
                            <XCircle onClick={() => setModalOpen(false)}/>
                        </header>
                        <main className="">
                            {tabModal === "profile" && (
                                <div className="border-4 border-red-700 h-86">

                                </div>
                            )}
                            {tabModal === "Setting" && (
                                <div className="border-4 border-purple-700 h-86">

                                </div>
                            )}
                            {tabModal === "About" && (
                                <div className="border-4 border-pink-700 h-86">

                                </div>
                            )}
                        </main>
                        <footer className="flex shrink-0 justify-items-center-safe w-39 mt-auto translate-x-70.5 mb-3">
                            <div className="flex items-center justify-center bg-white/35 w-50 h-10 rounded-3xl gap-x-8 ">
                                <User onClick={() => setTabModal("profile")} className={tabModal === "profile" ? "bg-blue-500" : ""}/>
                                <Settings onClick={() => setTabModal("Setting")}  className={tabModal === "Setting" ? "bg-blue-500" : ""}/>
                                <CircleQuestionMark onClick={() => setTabModal("About")}  className={tabModal === "About" ? "bg-blue-500" : ""}/>
                            </div>
                        </footer>
                    </div>
                </div>
            )}
        </>
    )
}