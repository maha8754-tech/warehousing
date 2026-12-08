"use client"

import { CircleQuestionMark, Settings, User, XCircle } from "lucide-react"
import { useState } from "react"

export default function Modal({modalOpen , setModalOpen , tabModal , setTabModal , tabTitle , setTabTitle }) {
    // const [tabTitle , setTabTitle] = useState()

    const titles ={
        1: "Information Profile",
        2: "Setting & Edit Accounting",
        3: "Developers & Analysor"
    }
    return(
        <>
            {modalOpen &&(
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50">
                    <div className="grid grid-cols-1 z-10 bg-white w-195 h-100 rounded-2xl">
                        <header className="grid grid-cols-[5%_95%] bg-blue-300 h-12 rounded-t-2xl place-items-center-safe">
                            <XCircle className="cursor-pointer" onClick={() => setModalOpen(false)}/>
                            <span>
                                {titles[tabTitle]}
                            </span>
                        </header>
                        <main className="h-76">
                            {tabModal === "profile" && (
                                <div className="h-full">
                                    <div className="grid grid-cols-3 place-self-center-safe h-full">
                                        <div className="flex items-center-safe justify-center">
                                            <img src="/warehousing/hatamTehrani.jpg" alt="hjghj" className="w-45 h-45 rounded-2xl"/>
                                        </div>
                                        <div className="grid">
                                            <ul className="grid gap-y-10 place-content-center">
                                                <li className="flex gap-x-1">
                                                    <strong>FullName :</strong>
                                                    <span className="text-gray-600">
                                                        mahdi rush
                                                    </span>
                                                </li>
                                                <li className="flex gap-x-1">
                                                    <strong>UserName :</strong>
                                                    <span className="text-gray-600">
                                                        @mahdirush
                                                    </span>
                                                </li>
                                                <li className="flex gap-x-1">
                                                    <strong>PhoneNumber :</strong>
                                                    <span className="text-gray-600">
                                                        0913285496
                                                    </span>
                                                </li>
                                                <li className="flex gap-x-1">
                                                    <strong>E-mail :</strong>
                                                    <span className="text-gray-600">
                                                        dlkfg@gmail.com
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="grid">
                                            <ul className="grid gap-y-10 place-content-center">
                                                <li className="flex gap-x-1">
                                                    <strong>RuleCompany :</strong>
                                                    <span className="text-gray-600">
                                                        Administrator
                                                    </span>
                                                </li>
                                                <li className="flex gap-x-1">
                                                    <strong>NationalID :</strong>
                                                    <span className="text-gray-600">
                                                        6543765775
                                                    </span>
                                                </li>
                                                <li className="flex gap-x-1">
                                                    <strong>Admin :</strong>
                                                    <span className="text-gray-600">
                                                        mahdi rush
                                                    </span>
                                                </li>
                                                <li className="flex gap-x-1">
                                                    <strong>Group :</strong>
                                                    <span className="text-gray-600">
                                                        Finance
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {tabModal === "Setting" && (
                                <div className="grid place-items-center h-80">
                                    
                                        <form className="flex flex-col w-143 items-center-safe justify-center gap-3">
                                            <div className="grid grid-cols-2 gap-2 w-full">
                                            <div className="flex flex-col gap-2">
                                            <label htmlFor="Name" className="text-sm text-blue-500">
                                                UserName
                                            </label>
                                            <input 
                                                type="text" 
                                                name="fullName"
                                                required
                                                autoComplete="name"
                                                placeholder="mantunio"
                                                // value={formData.userName}
                                                // onChange={handleChange}
                                                // pattern="09[0-9]{9}"
                                                className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                                            />
                                            </div>

                                            <div className="flex flex-col gap-2">
                                            <label htmlFor="Email" className="text-sm text-blue-500">
                                                Email
                                            </label>
                                            <input 
                                                type="email" 
                                                name="email"
                                                required
                                                autoComplete="email"
                                                placeholder="example@gmail.com"
                                                // value={formData.email}
                                                // onChange={handleChange}
                                                pattern="[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,}"
                                                className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                                            />
                                            </div>

                                            <div className="flex flex-col gap-2">
                                            <label htmlFor="Password" className="text-sm text-blue-500">
                                                password
                                            </label>
                                            <input 
                                                type="password" 
                                                name="password"
                                                required
                                                // autoComplete="phone"
                                                // placeholder=""
                                                // value={formData.passwordHash}
                                                // onChange={handleChange}
                                                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@&$]).{8,}"
                                                className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                                            />
                                            </div>

                                            <div className="flex flex-col gap-2">
                                            <label htmlFor="phone" className="text-sm text-blue-500">
                                                Mobile
                                            </label>
                                            <input 
                                                type="tel"
                                                name="mobile"
                                                required
                                                autoComplete="phone"
                                                placeholder="09xxxxxxxxx"
                                                // value={formData.phoneNumber}
                                                // onChange={handleChange}
                                                pattern="09[0-9]{9}"
                                                className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                                            />
                                            </div>

                                            
                                            <div className="flex flex-col gap-2">
                                            <label htmlFor="image" className="text-sm text-blue-500">
                                                Img-Profile
                                            </label>
                                            <input 
                                                type="file"
                                                // name="mobile"
                                                accept="image/*"
                                                required
                                                // autoComplete="phone"
                                                // placeholder="09xxxxxxxxx"
                                                // value={formData.mobile}
                                                // onChange={handleImageChange}
                                                // pattern="09[0-9]{9}"
                                                className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                                            />
                                            </div>
                                            </div>
                                        </form>
                                    </div>
                            )}
                            {tabModal === "About" && (
                                <div className=" h-full">
                                    <div className="grid grid-rows-3 gap-y-10 justify-center mt-6">
                                        <div className="flex gap-x-5">
                                            <img src="/warehousing/Next.jpg" alt="" className="w-15 h-15 rounded-4xl"/>
                                            <div className="grid font-bold">
                                                <a href="https://github.com/trello962-redux">
                                                    <span className="text-blue-500">Mahdi Rush</span>
                                                    <p className="text-green-500">ProjectManager & Front-End Develoer</p>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex gap-x-5">
                                            <img src="/warehousing/mantunio.jpg" alt="" className="w-15 h-15 rounded-4xl"/>
                                            <div className="grid font-bold">
                                                <a href="https://github.com/mantounio">
                                                    <span className="text-blue-500">Mahdi Norozi </span>
                                                    <p className="text-green-500">Back-End Develoer & DB Admin(DBA)</p>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex gap-x-5">
                                            <img src="/warehousing/farzad.png" alt="" className="w-15 h-15 rounded-4xl"/>
                                            <div className="grid font-bold ">
                                                <a href="https://github.com/fjebelinezhad-prog">
                                                    <span className="text-blue-500">Farzad JebeliNezhad</span>
                                                    <p className="text-green-500">Diagram Designer & Analyst</p>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </main>
                        <footer className="flex shrink-0 justify-items-center-safe w-39 mt-auto translate-x-80 mb-3">
                            <div className="flex items-center justify-center bg-black/35 w-50 h-10 rounded-3xl gap-x-8 ">
                                <User size={28} onClick={() => setTabModal("profile") & setTabTitle(1)} className={tabModal === "profile" ? "bg-blue-500 rounded-xl p-1" : "cursor-pointer"}/>
                                <Settings size={28} onClick={() => setTabModal("Setting") & setTabTitle(2)}  className={tabModal === "Setting" ? "bg-blue-500 rounded-xl p-1" : "cursor-pointer"}/>
                                <CircleQuestionMark size={28} onClick={() => setTabModal("About") & setTabTitle(3)}  className={tabModal === "About" ? "bg-blue-500 rounded-xl p-1" : "cursor-pointer"}/>
                            </div>
                        </footer>
                    </div>
                </div>
            )}
        </>
    )
}