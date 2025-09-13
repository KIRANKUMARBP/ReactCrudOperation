import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Create = () => {
    const [Name ,setName]=useState("");
    const [Email,setEmail]=useState("");
    const header={"Access-Control-Allow-Origin": "*"};

// useNaavigation is function which is used to navigate through the pages
    const history=useNavigate();

    const handleSubmit=(e)=>{
      // prevents the page reload 
        e.preventDefault();
            axios.post(
                "https://68c1696598c818a69401d1ce.mockapi.io/React-crud",{
                Name:Name,
                Email:Email,
                header,

            });
            history("/read")
    }


  return (
    <>
    <div>Create</div>
    <form>
  <div className="mb-3">
     <div className="mb-3">
    <label htmlFor="Name" className="form-label">Name</label>
    <input type="text" className="form-control" onChange={(e)=>setName(e.target.value)} />
  </div>
    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control"  aria-describedby="emailHelp" 
    onChange={(e)=>setEmail(e.target.value)}
    />
  </div>

  <button type="submit" className="btn btn-primary" onClick={handleSubmit} >Submit</button>
</form>

    </>
    
  )
}

export default Create