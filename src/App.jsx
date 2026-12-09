// import UserProfile from './components/UserProfile'd
import ChangeJob from './components/ChangeDetails'
import Array from './components/Array'

import './App.css'

function App() {
  // const userDetails = {
  //   userId : 107,
  //   username : "Sreenath",
  //   CGPA : 8.83
  // }

  const user = {
    name : "Sreenath",
    age : 20,
    job : "student" 
  }

  return (
    <>
    <div>
      {/* <UserProfile userDetails={userDetails} /> */}
      <ChangeJob  user={user}/>
      <Array />
    </div>
    </>
  )
}

export default App
