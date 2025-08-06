import React from "react";
import Card from "./Card";
// import "./Card.css"; 
import Data from "./Data"; 
import { Link } from "react-router-dom"; 
import { useSearchParams } from "react-router-dom";
function Users() {
   const [SearchName] = useSearchParams();
  const name = SearchName.get("name");
  const user = name
    ? Data.filter((user) => user.name.toLowerCase().includes(name.toLowerCase()))
    : Data;
  return (
    <div className="user-list">
      <h1>User Details</h1>
      <br></br>
      {user.map((user, index) => (
        <Link key={user.id} to={`/users/${user.id}`}>
          <Card user={user} index={index + 1} />
        </Link>
      ))}
    </div>
  );
}

export default Users;