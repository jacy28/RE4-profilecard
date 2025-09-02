import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({name = "Christy", age=25, city="Tenkasi"}) => {
    return(
        <div className="profile-card">
            <h1>{name}</h1>
            <p>Age: {age}</p>
            <p>City: {city}</p>
        </div>
    );
};

export default ProfileCard;