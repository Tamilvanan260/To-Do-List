import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(props) {

    const navigate = useNavigate()
    
    const user = props.user
    const setNameUser = props.setNameUser

    const [eusername, setEuserName] = useState("")
    const [euserpassword, setEuserPassword] = useState("")

    function handleUname(evt) {
        setEuserName(evt.target.value)
    }
    function handleUpass(evt) {
        setEuserPassword(evt.target.value)
    }

    function addUser() {
        setNameUser([...user, { username: eusername, password: euserpassword }])
        navigate("/login")
    }


    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi!👋</h1>
                <p>You can Signup here :) </p>
                <div className="flex flex-col gap-2 mt-2 mb-2"  >
                    <input
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="text"
                        placeholder="username"
                        onChange={handleUname} />

                    <input
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="text"
                        placeholder="password"
                        onChange={handleUpass} />


                    <input
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="text"
                        placeholder="confirm password"></input>

                    <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick={addUser}>Sign Up</button>
                </div>

                <p>Already have an account ? <Link to="/login" className="underline">Login</Link> </p>


            </div>

        </div>
    )
}

export default Signup;