import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Data from './Data';

function UserDetails() {
 

  return (
    <>
      {Data.map((u) => (
        <div key={u.id}>
          <h1>Hello I am from UserDetails</h1>
          <p>ID: {u.id}</p>
          <p>Name: {u.name}</p>
          <p>Email: {u.email}</p>

          <Link to="/user">
            <button>Go Back</button>
          </Link>
        </div>
      ))}
    </>
  );
}

export default UserDetails;
