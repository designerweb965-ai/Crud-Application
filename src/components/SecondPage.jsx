import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const SecondPage = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState("false");
  const [loading, setLoading] = useState("true")
  const nav = useNavigate();

  const { state } = useLocation();

  const ExistUser = !!state?.item;

  useEffect(() => {
    if (state?.item) {
      const { item } = state;
      setFirstName(item.firstName || '');
      setLastName(item.lastName || '');
      setEmail(item.email || '');
      setPassword(item.password || '');
      setAddress(item.address || '');
      setAge(item.age || '');
    }
  }, [state]);

  const manageUser = (e) => {
    e.preventDefault();
    setLoading(true);

    if (ExistUser) {
      const { item } = state;

      axios.put(`https://68849c83745306380a38cbd1.mockapi.io/userDetails/${item.id}`, {
        firstName,
        lastName,
        email,
        password,
        address,
        age,
      })
        .then(() => {
          nav("/");
        })
        .catch((error) => {
          console.log('Update Error', error);
        })
        .finally(() => setLoading(false));
    } else {
      axios.post('https://68849c83745306380a38cbd1.mockapi.io/userDetails', {
        firstName,
        lastName,
        email,
        age,
        address,
        password,
      })
        .then(() => {
          nav('/');
        }).catch((error) => {
          setError(true);
        }).finally(() => {
          setLoading(false)
        })
    }
  }


  //   axios.post('https://68849c83745306380a38cbd1.mockapi.io/userDetails',{firstName,lastName,email,age,address,password}).then(()=>{
  //     nav('/')
  //   }).catch((error)=>{
  //      setError(true);
  //   }).finally(()=>{
  //      setLoading(false)
  //   })
  // }




  return (
    <div style={{ width: "1415px",height:"700px", display: "flex", justifyContent: "center", flexDirection: "column", backgroundColor: "pink" }}>
      <h1>
        {ExistUser ? 'Update User' : 'Create New User'}
      </h1>
      <form onSubmit={manageUser}>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label" >First Name</label>
          <input type="text" class="form-control" placeholder="first name" onChange={(e) => setFirstName(e.target.value)
          } value={firstName}></input>
        </div>
        <div class="mb-3">
          <label for="exampleInputPassword1" class="form-label">Last Name</label>
          <input type="text" class="form-control" placeholder="last name" onChange={(e) => setLastName(e.target.value)
          } value={lastName}></input>
        </div>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">Email address</label>
          <input type="email" class="form-control" id="exampleInputEmail1" placeholder="email" onChange={(e) => setEmail(e.target.value)} value={email}></input>
        </div>
        <div class="mb-3">
          <label for="exampleInputPassword1" class="form-label">Password</label>
          <input type="password" class="form-control" id="exampleInputPassword1" placeholder="password" onChange={(e) => setPassword(e.target.value)} value={password}></input>
        </div>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">Address</label>
          <input type="text" class="form-control" placeholder="address" onChange={(e) => setAddress(e.target.value)} value={address}></input>
        </div>
        <div class="mb-3">
          <label class="form-label">Age</label>
          <input type="number" class="form-control" placeholder="age" onChange={(e) => setAge(e.target.value)
          } value={age}></input>
        </div>
        <button type="submit" class="btn btn-primary">
          {ExistUser ? 'Update' : 'Submit'}
        </button>

      </form>
    </div>
  )
}

export default SecondPage
