import { useState } from "react"
import ToDoForm from "./ToDo Form"
import ToDoList from "./TodoList"

function ToDoContainer() {

    const [activityArr,setActivityArr] =useState([
        {
            id:1,
            activity:"Go for a walk"
        },
        {
            id:2,
            activity:"Wake up at 6AM"
        },
        {
            id:3,
            activity:"Take a Shower"
        },
        {
            id:4,
            activity:"Have a Breakfast"
        }
    ])
    return (
        <div>
            <div className="flex gap-5 flex-wrap ">

                <ToDoForm activityArr={activityArr} setActivityArr={setActivityArr}/>

                <ToDoList activityArr={activityArr} setActivityArr={setActivityArr}/>

            </div>
        </div>
    )
}
export default ToDoContainer;