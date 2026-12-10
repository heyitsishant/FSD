import { useState } from "react"


function Form() {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        Phone: "",
        skills: "",
    });
    
   const [completion, setCompletion] = useState(0);
<div>
    <h1>Complete Your Profile</h1>

    <input
     type="text" 
     placeholder="Name" 
      onChange={(event) => 
        setProfile((currProfile) => {
       return{
       ...currProfile,
       name:event.target.value,

        };
    }
    )}
    />

    <input type="text" placeholder="Email"/>

    <input type="text" placeholder="Phone" />

    <input type="text" placeholder="skills"/>

    <h2>profile completion : {}%</h2>
</div>
}