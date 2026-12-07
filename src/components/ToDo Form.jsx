import { useState } from "react"
function ToDoForm(props) {
    const activityArr = props.activityArr
    const setActivityArr =props.setActivityArr

    const [newActivity,setNewActivity] =useState("")    
    
    function handleChange(evt){
        setNewActivity(evt.target.value)
    }
    
    function handleSubmit(){
        setActivityArr([...activityArr,{id:activityArr.length+1, activity:newActivity}])
        setNewActivity("")
    }



    return (
        <div>
            <div className="flex flex-col  gap-3 ">
                <h1 className="text-2xl font-medium">Manage Activities</h1>

                <div className="flex gap-3" >
                    <input value={newActivity} onChange={handleChange} type="text" placeholder="Next Activity?" className="p-1 border border-black bg-transparent"></input>
                    <button onClick={handleSubmit} className="bg-black text-white p-1 border border-black">Add</button>
                </div>
            </div>
        </div>
    )

}

export default ToDoForm;