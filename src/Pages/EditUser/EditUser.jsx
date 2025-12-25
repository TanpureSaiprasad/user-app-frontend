import { Link, useParams, useNavigate } from 'react-router-dom';
import './EditUser.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const EditUser = () => {

  const [user,setUser] = useState({});
  const { userId } = useParams();
  const navigator = useNavigate();

  //forms fields validation 
  const [error, setError] = useState({
    name: "",
    email: "",
    contact: ""
  });

  // validation functions for name 
  const ValidateName = (value) => {
    if (!value.trim()) {
      setError({ ...error, name: "Name is required" });
    } else if (!/^[A-Za-z ]+$/.test(value)) {
      setError({ ...error, name: "Name must contain only letters" });
    } else if (value.length < 3) {
      setError({ ...error, name: "Name must be at least 3 characters" });
    } else {
      setError({ ...error, name: "" });
    }
  }

  // validation functions for contact
  const ValidateContact = (value) => {
      if (value === "") {
        setError({ ...error, contact: "Contact is required" });
      }else if (!/^[0-9]+$/.test(value)){
        setError({ ...error, contact: "Contact must contain only numbers" });
      }else if (value.length !== 10) {
        setError({ ...error, contact: "Must be 10 digits" });
      } else {
        setError({ ...error, contact: "" });
      }
  }

  // validation functions for email
  const ValidateEmail = (value) => {
     if (!value) {
      setError({ ...error, email: "Email is required" });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError({ ...error, email: "Please enter a valid email address" });
    } else {
      setError({ ...error, email: "" });
    }
  }

  let hasError = error.name !== '' || user.name === '' || error.email !== '' || user.email === ''|| user.contact === '' || error.contact !== '' || user.gender === null;


  useEffect(() => {
    axios.get(`${API_BASE_URL}/users/getUser/${userId}`)
    .then((res)=>{
      // console.log(res.data[0]);
      setUser(res.data[0]);
    })
    .catch(err => alert(err));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submitHandler = (e) => {
    e.preventDefault();
    
    const newUser = {
      name: user.name,
      email: user.email,
      contact: user.contact,
      gender: user.gender
    }

    // console.log(newUser);
    axios.put(`${API_BASE_URL}/users/updateUser/${userId}`, newUser)
    // eslint-disable-next-line no-unused-vars
    .then((res)=>{
      alert("User updated successfully");
      navigator('/');
    })
    .catch((err)=>{
      alert(err);
    })
    
    
  }


  return (
    <div className="form-container">
        <h1>Edit User</h1>

        <form onSubmit={submitHandler}>
            <input type="text" placeholder="Enter full name" defaultValue={user.name} onChange={(e)=>{setUser({...user, name : e.target.value}); ValidateName(e.target.value);}}required />
            {error.name && <span className="error">{error.name}</span>}

            <input type="email" placeholder="Enter email" defaultValue={user.email} onChange={(e)=>{setUser({...user, email : e.target.value}); ValidateEmail(e.target.value);}}required />
            {error.email && <span className="error">{error.email}</span>}

            <input type="number" placeholder="Enter contact number" defaultValue={user.contact} onChange={(e)=>{setUser({...user, contact : e.target.value}); ValidateContact(e.target.value);}} required />
            {error.contact && <span className="error">{error.contact}</span>}

            <div className="gender-group">
                <input type="radio" name="gender" checked={user.gender} onChange={(e)=>{setUser({...user, gender : e.target.checked})}}/>
                Male

                <input type="radio" name="gender" checked={!user.gender} onChange={(e)=>{setUser({...user, gender : !e.target.checked})}}/>
                Female
            </div>


            <button type="submit" disabled={hasError}>Update</button>

            
            <Link to="/" className='back-link'>Go Back</Link>
            
        </form>
    </div>
  )
}

export default EditUser
