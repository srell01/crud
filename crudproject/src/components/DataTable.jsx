import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import TopBar from './TopBar';
import Button from 'react-bootstrap/Button';
import axios from 'axios';
import { Link } from 'react-router-dom';

function DataTable() {
  const[AllEmp,setAllEmp]=useState([])
  
  const getemployee=async()=>{
    try{
    const reqres=await axios.get("http://localhost:5000/getEmp")
    // console.log(reqres.data.Employee)
    setAllEmp(reqres.data.Employee)
  }
  catch(e){
    console.log(e.response)
  }
  }
  // getemployee();
  useEffect(()=>{getemployee()},[])
  console.log(AllEmp);
  
  const deleteemployee=async(id)=>{
    
    try{
      console.log("hit")
      const res=await axios.delete( `http://localhost:5000/deleteemployee/${id}`)
      console.log(res)
      alert("employee deleted")
      getemployee();
    }
    catch(e){
      console.log(e);
    }
  }
         
  return (
  <>

  <Table striped bordered hover>
      <thead>
        <tr>
          <th>no:</th>
          <th> Name</th>
          <th>age</th>
          <th>designation</th>
          <th>
            salary </th>
            <th></th>
            <th></th>
        </tr>
      </thead>
      <tbody>
        {AllEmp.map((emp,index)=>(
        <tr key={emp._id}>
          <td>{index+1}</td>
          <td>{emp.name}</td>
          <td>{emp.age}</td>
          <td>{emp.designation}</td>
          <td>{emp.salary}</td>
         <td><Button as={Link}to ={`/Editform/${emp._id}`} variant="primary">edit</Button></td>
         <td> <Button variant="danger" onClick={()=>deleteemployee(emp._id)}>Delete</Button></td>

         
        </tr>
        ))}
        {/* <tr>
          <td>2</td>
          <td>adil</td>
          <td>22</td>
          <td>mernstack</td>
          <td>50000</td>
          <td><Button variant="primary">edit</Button></td>
          <td> <Button variant="danger">Danger</Button></td>
        </tr> */}
        
      </tbody>
      
    </Table>
  
  </>
  )
}

export default DataTable
