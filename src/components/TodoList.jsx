import { useState } from "react";
import Todoitem from "./Todoitem"

function ToDoList(props) {

    const activityArr = props.activityArr
    const setActivityArr =props.setActivityArr

    return (
        
            <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow">
                <h1 className="text-2xl font-medium mb-2">Today's Activity</h1>
                {
                    activityArr.length == 0?<p>You haven't added your activity yet</p> : null
                }
                
                {
                    activityArr.map((item,index)=>{
                        return <Todoitem key={index} id={item.id} activity={item.activity} index={index} activityArr={activityArr} setActivityArr={setActivityArr}></Todoitem>
                    })
                }
            </div>
        
    )
}

export default ToDoList;