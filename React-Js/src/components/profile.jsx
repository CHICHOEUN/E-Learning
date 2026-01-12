import React from "react";
import { useContext } from "react";
import { UserContext } from "./userContext";


const Profile = () => {
    const {user,setUser}=useContext(UserContext)
  return (
    <div>
      <h1 className="name">{user}</h1>
      <button className="button" onClick={() => setUser("Thida")}>
        Change User name
      </button>
    </div>
  );
};

export default Profile;
