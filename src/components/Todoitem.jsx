function Todoitem(props) {

    const activityArr = props.activityArr
    const setActivityArr =props.setActivityArr

    const handleDelete=(revomeid)=>{
        var temArr = activityArr.filter((value)=>{
            if(value.id === revomeid){
                return false
            }else{
                return true
            }

        })
        setActivityArr(temArr)


    }
    return (
        <div className="flex justify-between">
            <p >{props.index + 1}.{props.activity}</p>
            <i onClick={()=>{handleDelete(props.id)}} className="fa-regular fa-trash-can text-red-500"></i>
        </div>
    )
}
export default Todoitem;