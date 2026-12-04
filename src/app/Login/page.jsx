"use client";
import { CheckCircle, HelpCircle, Home, X, XCircle } from "lucide-react";
import Error from "next/error";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect , useState } from "react";


const imageLS = [
  "/warehousing/them1.jpg",
  "/warehousing/them2.jpg",
  "/warehousing/them3.jpg",
  "/warehousing/them4.jpg",
  "/warehousing/them5.jpg",
  "/warehousing/them6.jpg",
  "/warehousing/them7.jpg"
]
 
export default function Login(){
    const router = useRouter()
    const {login} = useAuth()
    const [formLs , setFormLs] = useState("login")
    const [loading, setLoading] = useState(false);
    const [error , setError] = useState("")
    const [message , setMessage] = useState()
    const [loginData , setLoginData] = useState({
      userName : "",
      password : ""
    })
    const [registerData , setRegisterData] = useState({
      userName : "",
      email : "",
      password : ""
    })

    const handleChange = (e , type) =>{
      if (type === "login") {
        setLoginData({
          ...loginData,
          [e.target.name]: e.target.value
        })
      } else {
        setRegisterData({
          ...registerData,
          [e.target.name]: e.target.value
        })
      }
      }
      //  Login API
      const handleLogin = async(e) =>{
            e.preventDefault()
            setLoading(true)
            setError("")
            // setMessage("")

            try{
                const baseUrl = process.env.NEXT_PUBLIC_API_URL;
                const response = await fetch(
                  `${baseUrl}/api/Account/login`,
                  {
                    method: "POST",
                    // credentials: "include",
                    headers: {
                      "Content-Type": "application/json"
                    },
                    body: JSON.stringify(loginData)
                  }
                )
                const result = await response.json()

                if (!response.ok) {
                  throw new Error(
                    result.message || "Login failed"
                  )
                // } else if(response.ok){
                //   const result = await response.json()
                //   sessionStorage.setItem(
                //     "accessToken",
                //     result.data.accessToken
                //   )
                  
                }
                const success = await login(
                  result.data.accessToken
                )
                if (!success) {
                  throw new Error("Not success userInfo Get")
                }
                router.replace("/Home")
                // const token = sessionStorage.getItem("accessToken")

                // const response2 = await fetch(
                //   `${baseUrl}/api/Account/me`,
                //   {
                //     headers:{
                //       Authorization: `Bearer ${token}`
                //     }
                //   }
                // )
                // if (response2.ok) {
                //   const result = await response2.json()
                //   sessionStorage.setItem(
                //   "accessToken",
                //   result.data.accessToken
                //   )
                // }
                
              } catch(err){
                setError(err.message)
              } finally {
                setLoading(false)
              }
    }

    // Register API 
    const handleRegister = async(e) =>{
            e.preventDefault()
            setLoading(true)
            setError("")
            setMessage("")
    
    try{
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const response = await fetch(
        `${baseUrl}/api/Account/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(registerData)
        }
      )
      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message || "Registration failed"
        )
      }
      setMessage("Signing OK")
      setFormLs("login")

      setLoginData({
        userName: registerData.userName,
        passwordHash: ""
      })
    } catch(err){
      setError(err.message)
    } finally {
      setLoading(false)
    }
    }
    

    
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    // const [checkingEmail, setCheckingEmail] = useState(false);
    // const [emailStatus, setEmailStatus] = useState(null); // null | 'exists' | 'not-found'
    // const [userImage, setUserImage] = useState(null);
    // const [userName, setUserName] = useState('');
    // const [loginMessage, setLoginMessage] = useState('');

    

    
//     const handleEmailBlur = async () => {
//       if (!email) {
//         setEmailStatus(null);
//         setUserImage(null);
//         return;
//       }

//       setCheckingEmail(true);
//       setEmailStatus(null);

//       try {
//       const res = await fetch(`/api/check-email?email=${encodeURIComponent(email)}`);
//       const data = await res.json();

//       if (res.ok && data.exists) {
//         setEmailStatus('exists');
//         setUserImage(data.imagePath);
//         setUserName(data.fullName);
//       } else {
//         setEmailStatus('not-found');
//         setUserImage(null);
//         setUserName('');
//       }
//     } catch (error) {
//       setEmailStatus('not-found');
//     } finally {
//       setCheckingEmail(false);
//     }
//   };

    
    // const handleLogin = async (e) => {
    //   e.preventDefault();
    //   setLoading(true);
    //   setLoginMessage('');

    //   try {
    //     const res = await fetch('/api/login', {
    //       method: 'POST',
    //       headers: { 'Content-Type': 'application/json' },
    //       body: JSON.stringify({ email, password }),
    //     });

    //     const data = await res.json();

    //     if (res.ok) {
    //       setLoginMessage('✅ ' + data.message);
    //       
    //       // window.location.href = '/dashboard';
    //     } else {
    //       setLoginMessage('❌ ' + data.message);
    //     }
    //   } catch (error) {
    //     setLoginMessage('❌ خطا در ارتباط با سرور');
    //   } finally {
    //     setLoading(false);
    //   }
    // };

    const [image , setImage] = useState("");
  //   const [home , setHome] = useState(false)
    
    
  //   const [formData, setFormData] = useState({
  //     userName: "",
  //     email: "",
  //     passwordHash: "",
  //     phoneNumber: "",
  //     image: "",
  // });
    
    const [imageFile, setImageFile] = useState('null');
    const [imagePreview, setImagePreview] = useState('null');
  //   const [message, setMessage] = useState('');
  //   const [loading, setLoading] = useState(false);


    useEffect(() => {
      const randomIndex = Math.floor(Math.random() * imageLS.length);
      setImage(imageLS[randomIndex]);
    } , []);

    if(!image) return null;

  // const handleChange = (e) => {
  //   setFormData({ ...formData, [e.target.name]: e.target.value });
  // };

  // const handleImageChange = (e) => {
  //   const file = e.target.files[0]
  //   if (file) {
  //     setImageFile(file)
  //     setImagePreview(URL.createObjectURL(file))
  //   }
  // }

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setMessage('');

  //   try {
  //     const data = new FormData() 
  //     data.append('userName' , formData.userName)
  //     data.append('email' , formData.email)
  //     data.append('passwordHash' , formData.passwordHash)
  //     data.append('phoneNumber' , formData.phoneNumber)
  //     if (imageFile) {
  //       data.append('image' , imageFile)
  //     }

  //     const [response1 , response2] = await Promise.all([
  //           fetch(`${baseUrl}/api/Portfolio/total_quantity/dbf8c644-7649-4173-aa38-67ceb7f9b298`),
  //           fetch(`${baseUrl}/api/Portfolio/total_lowstock/dbf8c644-7649-4173-aa38-67ceb7f9b298`),
  //           fetch(`${baseUrl}/api/Portfolio/total_averagestock/dbf8c644-7649-4173-aa38-67ceb7f9b298`),
  //           fetch(`${baseUrl}/api/Portfolio/total_highstock/dbf8c644-7649-4173-aa38-67ceb7f9b298`)
  //               ])
  //               if (!response1.ok || !response2.ok || !response3.ok || !response4.ok) {
  //                   throw new Error("Error Get portfolio")
  //               }
    
  //               const [data1 , data2 , data3 , data4] = await Promise.all([
  //                   response1.json(),
  //                   response2.json(),
  //                   response3.json(),
  //                   response4.json()
  //               ])


  //     const res = await fetch('/api/users', {
  //       method: 'POST',
  //       // headers: { 'Content-Type': 'application/json' },
  //       body: data,
  //       // body: JSON.stringify(formData),
  //     });

  //     const result = await res.json();

  //     if (res.ok) {
  //       setMessage('✅ ' + result.message);
  //       setFormData({ userName: '', email: '', passwordHash: '' , phoneNumber: '' , image:''});
  //       setImageFile(null)
  //       setImagePreview(null)
  //       // setFormData({ email: '' , mobile: ''});
  //     } else {
  //       setMessage('❌ ' + result.message);
  //     }
  //   } catch (error) {
  //     setMessage('❌ خطا در ارتباط با سرور');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

    return(
        <div className="relative min-h-screen overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img src={image} alt="Image" className="w-full h-full object-cover"/>
          </div>
          {/* <header className="bg-amber-800 h-100"></header> */}
          {/* <Link href="/" className="z-100">go to home</Link> */}
          <main className="relative z-10 min-h-screen flex items-center justify-center">
            {/* <div className="bg-red-400 w-20 h-20"> */}
              <Link href="/">
                <div onMouseEnter={() => setHome(true)} onMouseLeave={() => setHome(false)} className="absolute top-12 left-98 z-100 bg-white p-2 rounded-3xl hover:cursor-pointer hover:rounded-r-none">
                  <Home className=""/>
                </div>
              </Link>
              {/* {home && (
                <div className="absolute block text-center top-12 left-107 w-35 h-10 z-100 bg-white p-2 rounded-r-3xl cursor-pointer">
                <span className="text-md">صفحه اصلی</span>
              </div>
              )} */}
              
            {/* </div> */}
            {/* form */}
            {formLs === "login" &&(
              <div className="flex flex-col mt-15 items-center w-full max-w-xl h-130 rounded-2xl bg-white/20 p-8 shadow-xl backdrop-blur-md">
                
                {/* onSubmit={handleLogin} */}
                <form onSubmit={handleLogin} className="flex flex-1 flex-col -mt-12 justify-center gap-3">

                  <div className="flex flex-col gap-2">
                    <label htmlFor="Name" className="text-sm text-red-600">
                      ایمیل
                    </label>
                    <input 
                      type="text" 
                      name="userName"
                      required
                      autoComplete="email"
                      placeholder="example@gmail.com"
                      value={loginData.userName}
                      onChange={(e) => handleChange(e , "login")}
                    //   onBlur={handleEmailBlur}
                      pattern="[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,}"
                      className="bg-black/50 w-80 h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="Password" className="text-sm text-red-600">
                      رمز عبور
                    </label>
                    <input 
                      type="password" 
                      name="password"
                      required
                      // autoComplete="phone"
                      // placeholder=""
                      value={loginData.password}
                      onChange={(e) => handleChange(e , "login")}
                      // pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@&$]).{12,}"
                      className="bg-black/50 w-80 h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                    />
                  </div>
                  {/* <Link href="/"> */}
                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full h-12 rounded-2xl bg-white text-black font-medium hover:bg-white/50 hover:text-red-600 cursor-pointer transition"
                    >
                      {loading ? 'در حال ورود...' : 'ورود کاربر'}
                    </button>
                  {/* </Link> */}
                    <button 
                      className="bg-amber-400 cursor-pointer hover:bg-amber-50"
                      onClick={() => setFormLs("register")}
                    >
                     حساب کاربری ندارید؟ 
                    </button>
                </form>
                {/* {message && <p className="mt-10">{message}</p>} */}
                {/* {emailStatus === 'not-found' && (
                  <p style={{ fontSize: 12, color: 'red', marginTop: 5 }}>
                    ❌ این ایمیل ثبت نشده است
                  </p>
                )} */}
              </div>
            )}
            



            {/* ثثثثثثثثثثبت نامممممممممممممممممممممممم */}
            {formLs === "register" &&(
              <div className="flex flex-col mt-15 items-center w-full max-w-xl h-130 rounded-2xl bg-white/20 p-8 shadow-xl backdrop-blur-sm">
                <div className="flex -mt-22 items-center justify-center bg-purple-300 w-30 h-30 rounded-full">
                  <h1 className=" flex text-2xl text-center">CRWEB</h1>
                </div>
                {/* onSubmit={handleSubmit} */}
                <form onSubmit={handleRegister} className="flex flex-col w-143 items-center-safe mt-15 justify-center gap-3">
                  <div className="grid grid-cols-2 gap-2 w-full">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="Name" className="text-sm text-red-600">
                        نام و نام خانوادگی
                      </label>
                      <input 
                        type="text" 
                        name="userName"
                        required
                        autoComplete="name"
                        placeholder="علی مرتضوی"
                        value={registerData.userName}
                        onChange={(e) => handleChange(e , "register")}
                        // pattern="09[0-9]{9}"
                        className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="Email" className="text-sm text-red-600">
                        ایمیل
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        autoComplete="email"
                        placeholder="example@gmail.com"
                        value={registerData.email}
                        onChange={(e) => handleChange(e , "register")}
                        pattern="[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,}"
                        className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="Password" className="text-sm text-red-600">
                        رمز عبور
                      </label>
                      <input 
                        type="password" 
                        name="password"
                        required
                        // autoComplete="phone"
                        // placeholder=""
                        value={registerData.passwordHash}
                        onChange={(e) => handleChange(e , "register")}
                        pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@&$]).{8,}"
                        className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-sm text-red-600">
                        موبایل
                      </label>
                      <input 
                        type="tel"
                        name="mobile"
                        // required
                        autoComplete="phone"
                        placeholder="09xxxxxxxxx"
                        // value={formData.phoneNumber}
                        // onChange={handleChange}
                        // pattern="09[0-9]{9}"
                        className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                      />
                    </div>

                    
                    <div className="flex flex-col gap-2">
                      <label htmlFor="image" className="text-sm text-red-600">
                        پروفایل
                      </label>
                      <input 
                        type="file"
                        // name="mobile"
                        // accept="image/*"
                        // required
                        // autoComplete="phone"
                        // placeholder="09xxxxxxxxx"
                        // value={formData.mobile}
                        // onChange={handleImageChange}
                        // pattern="09[0-9]{9}"
                        className="bg-black/50 w-full h-12 rounded-2xl text-amber-50 outline-none border border-white/10 focus:border-white/40"
                      />
                    </div>

                    {/* {imagePreview && (
                      <div>
                        <img 
                          src={imagePreview} 
                          alt="پیش نمایش" 
                          className="w-25 h-25 object-cover rounded-lg"
                        />
                      </div>
                    )} */}

                  </div>
                  {/* <Link href="/"> */}
                  <div>
                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full h-12 rounded-2xl bg-white text-black font-medium hover:bg-white/50 hover:text-red-600 cursor-pointer transition"
                    >
                      {loading ? 'در حال ارسال به سرور...' : 'ثبت نام کاربر'}
                    </button>
                  {/* </Link> */}
                    <button 
                      className="bg-amber-400 cursor-pointer hover:bg-amber-50"
                      onClick={() => setFormLs("login")}
                    >
                     ورود به حساب کاربری
                    </button>
                  </div>
                </form>
                
                {message && <p className="mt-10">{message}</p>}
              </div>
            )}
            


          </main>
          

          

        </div>
    )
}
