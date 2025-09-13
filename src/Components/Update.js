import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom'

const Update = () => {

  const [id, setId] = useState(0);
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");

  console.log(Name);
  console.log(Email);

    const navigate = useNavigate();
  useEffect(() => {

    setId(localStorage.getItem("id"));
    setName(localStorage.getItem("Name"));
    setEmail(localStorage.getItem("Email"));
  }, []);
  
  const handleUpdate = (e) => {
    e.preventDefault();
    console.log("Id...", id);
    axios
      .put(`https://68c1696598c818a69401d1ce.mockapi.io/React-crud/${id}`, {
        Name: Name,
        Email: Email,
      })
      .then(() => {
        navigate("/read");
      });
  };

  return (
    <>
        <form>
  <div className="mb-3">
     <div className="mb-3">
    <label htmlFor="Name" className="form-label" >Name</label>
    <input type="text" className="form-control" value={Name}
            onChange={(e) => setName(e.target.value)}  />
  </div>
    <label htmlFor="exampleInputEmail1" className="form-label" >Email address</label>
    <input type="email" className="form-control"  aria-describedby="emailHelp" 
   value={Email}
            onChange={(e) => setEmail(e.target.value)}
    />
  </div>

  <button type="button" class="btn btn-warning" onClick={handleUpdate}>Update</button>
</form>
    </>
  )
}

export default Update