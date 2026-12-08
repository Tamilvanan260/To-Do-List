import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(props) {

    const navigate = useNavigate()

    const [eusername, setEuserName] = useState("")
    const [euserpassword, setEuserPassword] = useState("")

    const [ruser, setRuser] = useState(true)

    const user = props.user


    function checkUser() {

        var userNotfound = false

        user.forEach((item) => {
            if (item.username === eusername && item.password === euserpassword) {
              
                console.log("Login Successfull")
                userNotfound = true

                navigate("/landing",{state:{user:eusername}})
                
            }
        })
        if (userNotfound === false) {
            setRuser(false)
            console.log("Login Failed")
        }
    }


    function handleUname(evt) {
        setEuserName(evt.target.value)
    }
    function handleUpass(evt) {
        setEuserPassword(evt.target.value)
    }



    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi!👋</h1>

                {
                    ruser ? <p>I help you manage your activities after you login :)</p> : <p className="text-red-500">Please Sign Up Before you Login</p>

                }

                <div className="flex flex-col gap-2 mt-2 mb-2">

                    <input
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="text"
                        placeholder="username"
                        onChange={handleUname} />

                    <input
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="text" placeholder="password"
                        onChange={handleUpass} />

                    <button
                        onClick={checkUser}
                        className="bg-[#FCA201] w-24 p-1 rounded-md">Login</button>
                </div>
                <p>Don't have an account ? <Link to="/signup" className="underline" >Sign Up</Link> </p>


            </div>

        </div>
    )
}

export default Login;