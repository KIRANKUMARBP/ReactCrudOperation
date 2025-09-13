import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Read = () => {
    const [data,setData]=useState([])
    function getdata (){
        axios
        .get("https://68c1696598c818a69401d1ce.mockapi.io/React-crud")
        // .then((re)={} ) it is the response from the server when gives the data asynchronusly
            .then((res)=>{
                console.log(res.data);
                setData(res.data);
            })
        
    }

    // use effect is a hook which rerender everytime when component is renders use effect is
    // useeffect is used when geting data from api , statedata is change and etc
    // useeffecrt is like onload in dot.net`

    useEffect(()=>{
  getdata();
    },[]);



    const Backform=useNavigate();
    const handleBack =()=>{
        Backform("/")
    }

    const setToLocalStorage = (id, Name, Email) => {
      console.log("name",Name);
      console.log("email",Email);
    localStorage.setItem("id", id);
    localStorage.setItem("Name", Name);
    localStorage.setItem("Email", Email);
  };

 function handleDelete(id){
    axios.delete(`https://68c1696598c818a69401d1ce.mockapi.io/React-crud/${id}`)
    .then(()=>{
         getdata();

    })
    
 }
  return (
    <>
   <h1>User login Data</h1>
   <br></br>
   <button type="button" class="btn btn-dark" onClick={handleBack}>Back</button>
    <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Edit</th>
      <th scope="col">Delete</th>
    </tr>
  </thead>

  {/* we made table dynamic like we looped through the data and made the rows dynamic loading
  through the javascript jsx by adding   */}
  {
    data.map((eachData)=>{
        return(
            <>
              <tbody>
    <tr>
      <th scope="row">{eachData.id}</th>
      <td>{eachData.Name}</td>
      <td>{eachData.Email}</td>
    
      <td>
        <Link to="/Update">
        <button type="button" class="btn btn-success "onClick={() =>
                          setToLocalStorage(
                            eachData.id,
                            eachData. Name,
                            eachData.Email
                          )
                        }>Edit</button>
         </Link>
        
        </td>
      <td><button type="button" class="btn btn-danger" onClick={()=>handleDelete(eachData.id)}>Delete</button></td>
    </tr>
   
  </tbody>
            </>
        )
    })
   }
</table>
    </>
    
  )
}

export default Read