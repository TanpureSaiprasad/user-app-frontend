import { Link } from 'react-router-dom';
import Table from '../../Components/Table/Table';
import './Dashboard.css';
import { useState } from 'react';

const Dashboard = () => {

  const [searchQuerry, setSearchQuerry] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  return (
    <>
      <h1>User Management App!!</h1>
      <div className='table-container'>

        <div className="search-row">
          <input className="search-field" placeholder='Search here...' type="search" onChange={(e) => setSearchQuerry(e.target.value)}/>

          <select className="search-by-gender" onChange={(e) => setGenderFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="true">Male</option>
            <option value="false">Female</option>
          </select>
        </div>

        <Link className='btn-add' to='/create-user'>Add User</Link>

        <Table searchQuerry={searchQuerry.toLowerCase()} genderFilter={genderFilter} />
      </div>
    </>
  )
}

export default Dashboard
