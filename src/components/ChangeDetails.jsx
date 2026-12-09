import { useState } from 'react';

export default function ChangeJob(props) {
    const [userDetails, setUserDetails] = useState(props.user)
    const [age, setNewAge] = useState(props.user.age)

    function changeJobHandler() {
        setUserDetails((prev) => ({...prev, job:"Engineer"}))
    }

    const changeAgeHandler = () => (
        setUserDetails((prev) => ({...prev, age: setNewAge(age + 1)}))
    )

    return (
        <div>
            <p>Name: {userDetails.name}</p>
            <p>Age: {age}</p>
            <p>Job: {userDetails.job}</p>
            <p>Undergraduate: {age > 20 ? "Completed" : "Not Applicable"}</p>

            <button onClick={changeJobHandler}>Click me to change the job</button>
            <button onClick={changeAgeHandler}>Click me to update the age</button>
        </div>
    )
}