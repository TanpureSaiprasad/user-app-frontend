import { Link } from 'react-router-dom';
import './TableRow.css';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const TableRow = ({ no, data, setData, }) => {
  // console.log(data);
  const userId = data._id;

  const handleDelete = () => {
    axios.delete(`${API_BASE_URL}/users/deleteUser/${userId}`).
    then(() => {
      // window.location.reload(); // To refresh the page after deletion but it reloads the entire page(hard refresh)

        axios.get(`${API_BASE_URL}/users/allUsers`).
        then((res)=>{
            setData(res.data);
        });
    }).catch((err) => alert(err));
  };
  
  return (
    <tr className='table-rows'>
        <td>{no}</td>
        <td>{data.name}</td>
        <td>{data.email}</td>
        <td>{data.gender ? "Male" : "Female"}</td>
        <td>{data.contact}</td>
        <td><Link to={`/edit-user/${userId}`} className='btn-edit'>Edit</Link></td>
        <td><button className='btn-delete' onClick={handleDelete}>Delete</button></td>
    </tr>
    
  );
};

export default TableRow
