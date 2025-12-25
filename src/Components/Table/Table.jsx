import axios from 'axios';
import TableRow from '../TableRow/TableRow';
import './Table.css';
import { useEffect, useState } from 'react';

const Table = ({searchQuerry, genderFilter}) => {

    const [data, setData] = useState([]);
    
    useEffect(() => {
        
        axios.get(`${import.meta.env.VITE_API_BASE_URL}/users/allUsers`)
        .then((res)=>{
            setData(res.data);
        })
        .catch((err)=>{
            console.log(err);
        })
    }, []);

    // console.log(data);

  return (
    <div >
      <table border={1} className='table'>
        <thead>
            <tr>
                <th>Sr No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Contact</th> 
                <th colSpan={2}>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                data.length > 0 ? 
                data.filter((user)=>{
                    return (user.name.toLowerCase().includes(searchQuerry) ||
                    user.email.toLowerCase().includes(searchQuerry) || 
                    user.contact.toLowerCase().includes(searchQuerry))
                }).filter((user)=>{
                    // console.log(genderFilter);
                   return genderFilter !== "all" ? String(user.gender) === genderFilter : true
                }).map((user,index)=>{
                    return <TableRow no={index+1} data={user} key={user._id} setData={setData}/> 
                })
                :
                <tr>
                    <td colSpan={7} style={{textAlign:'center'}}><h2>No Users Found</h2></td>
                </tr>
            }
          
        </tbody>
      </table>
    </div>
  )
}

export default Table
