import { Link, useNavigate } from 'react-router-dom';
import './CreateUser.css';
import { useState } from 'react';
import axios from 'axios';

const CreateUser = () => {

  const navigator = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [gender, setGender] = useState(null);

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

  let hasError = error.name !== '' || name === '' || error.email !== '' || email === ''|| contact === '' || error.contact !== '' || gender === null;

    const submitHandler = (e) => {
      e.preventDefault();
      const newuser = {
        name,
        email,
        contact,
        gender
      };
      // console.log(newuser);
      axios.post(`${import.meta.env.VITE_API_BASE_URL}/users/saveUser`, newuser)
      .then((res)=>{
          // console.log(res.data);
        res.data && alert('User '+res.data.name +' added successfully');
        // clear form
        navigator('/')
      })
      .catch((err)=>{
          alert('Error: '+err.message);
      })  
    }

      
  return (
    <div className="form-container">
      <h1>User Registration</h1>

        <form onSubmit={submitHandler}>
            <input type="text" placeholder="Enter full name" required onChange={(e)=>{setName(e.target.value); ValidateName(e.target.value);}}/>
            {error.name && <span className="error">{error.name}</span>}

            <input type="email" placeholder="Enter email" required onChange={(e)=>{setEmail(e.target.value); ValidateEmail(e.target.value);}} />
            {error.email && <span className="error">{error.email}</span>}

            <input type="number" placeholder="Enter contact number" required onChange={(e)=>{setContact(e.target.value); ValidateContact(e.target.value);}} />
            {error.contact && <span className="error">{error.contact}</span>}

            <div className="gender-group">
                <input type="radio" name="gender" value="male" required onClick={()=>{setGender(true)}}/>
                <label>Male</label>

                <input type="radio" name="gender" value="female" onClick={()=>{setGender(false)}}/>
                <label>Female</label>
            </div>

            
            <button type="submit" disabled={hasError}>Add User</button>

            
            <Link to="/" className='back-link'>Go Back</Link>
            
        </form>
    </div>
  )
}

export default CreateUser
