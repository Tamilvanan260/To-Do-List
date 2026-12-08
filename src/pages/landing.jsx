import { useLocation } from "react-router-dom";
import Header from '../components/Header';
import Card from '../components/Card';
import ToDoContainer from '../components/ToDoContainer';


function Landing() {

    const location = useLocation()

    return (
        <div className="bg-black p-10 "  >
            <div className="bg-[#EFEFEF] p-10 rounded-md ">
                {/* {header} */}
                <Header name={location.state.user}></Header>

                {/* {Card} */}
                <div className='flex justify-between gap-7 my-5 flex-wrap' >
                    <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"}></Card>
                    <Card bgcolor={"#FD6663"} title={"December 20"} subtitle={"14:20:08"}></Card>
                    <Card bgcolor={"#FC8201"} title={"Built Using"} subtitle={"React"}></Card>
                </div>

                {/* {ToDo Container} */}
                <ToDoContainer></ToDoContainer>

            </div>
        </div>
    )
}

export default Landing;