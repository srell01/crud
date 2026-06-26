import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import { Link } from 'react-router-dom';

function TopBar() {
  return (
    <>
   <Navbar className="bg-primary">
      <Container>
        <Navbar.Brand href="#home" className='text-light'>Employment-crud</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Button  as ={Link} to ='/register'variant="secondary" as={Link} to={"/add"}> Add new</Button>
          
        </Navbar.Collapse>
      </Container>
    </Navbar>

   
    </>
  )
}

export default TopBar
