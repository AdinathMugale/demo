import React from "react";


function Card({ user, index }) {
  return (
    <div className="card">
      <h4>{index}</h4>
      <p><strong>{user.name}</strong></p>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.address.city}</p>
    </div>
  );
}

export default Card;