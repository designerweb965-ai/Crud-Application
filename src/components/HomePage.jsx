import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { MdDeleteForever } from "react-icons/md";
import { MdOutlineSystemSecurityUpdate } from "react-icons/md";

const HomePage = () => {

    const [data,setData]=useState([]);
    const [error,setError]=useState("false");
    const [loading,setLoading]=useState("true");
    const history=useNavigate();

    function GetData(){
     axios.get("https://68849c83745306380a38cbd1.mockapi.io/userDetails").then((response)=>{
      setData(response.data);
      // console.log(data)
     }).catch((error)=>{
        setError(true)
     }).finally((loading)=>{
        setLoading(false)
     })   
    };

    function DeleteUser(id){
      axios.delete(`https://68849c83745306380a38cbd1.mockapi.io/userDetails/${id}`).then(()=>{
        setData(prev=>prev.filter(item=>item.id!==id))
      }).catch((error)=>{
        setError(false);
      }).finally((loading)=>{
        setLoading(false)
      })
    };

    const adduser=()=>{
      return(
        history('./adduser')
      )
    };

    useEffect(()=>{
        GetData()
    });
  return (
    <div>
        <div style={{display:"flex",justifyContent:"space-around", marginTop:"10px"}}>
            <h1>User detail</h1>
            <div class="input-group mb-3" style={{width:"250px"}}>
        <input type="text" class="form-control" placeholder="Search"></input>
     </div>
     <div>
        <button type="button" class="btn btn-primary" onClick={adduser}>Create New User</button>
     </div>
        </div>
      <table class="table">
  <thead>
    <tr>
      <th scope="col">ID</th>
      <th scope="col">FirstName</th>
      <th scope="col">LastName</th>
      <th scope="col">Email</th>
      <th scope="col">Password</th>
      <th scope="col">Address</th>
      <th scope="col">Age</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    {data.map((item,index)=>{
    return(
        <>
        <tr>
      <th scope="row">{index+1}</th>
      <td>{item.firstName}</td>
      <td>{item.lastName}</td>
      <td>{item.email}</td>
       <td>{item.password}</td>
        <td>{item.address}</td>
         <td>{item.age}</td>
          <td>{<MdOutlineSystemSecurityUpdate onClick={()=>history('/adduser',{state: {item}})} style={{fontSize:"30px"}}/>}</td>
           <td>{< MdDeleteForever  style={{fontSize:"30px"}} onClick={()=>DeleteUser(item.id)}/>}</td>
    </tr>
    </>
    )    
    })}
    
  </tbody>
</table>
    </div>
  )
}

export default HomePage
