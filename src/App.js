import { useEffect, useState } from "react";
import { Row, Col, Modal, message } from "antd";
import CardButton from "./components/CardButton";
import { LoadingOutlined } from '@ant-design/icons';
import { Flex, Spin } from 'antd';
// import './index.css'

const App = () => {
  const [users, setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading,setIsLoading] =useState(true)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
  })

  // Load from localStorage or API
  useEffect(() => {
    //Checking data is avalible from Localstorage 
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
      // console.log(savedUsers)
      setIsLoading(false)
    } 
     //If data is notavalible from Localstorage call Api and set data to local storage and users 
    else {
      const apiUrl = "https://jsonplaceholder.typicode.com/users";
      const options={
        method:'GET'
      }
      //using Asynchronous funtion to call api 
      const fetchData = async () => {
        try {
          const response = await fetch(apiUrl,options);
          const data = await response.json();
          setIsLoading(false)
          const usersWithFav = data.map((eachUser) => ({ ...eachUser, favorite: false }));
          //  Saving the details of the Eachuser in Users
          console.log(usersWithFav)
          setUsers(usersWithFav);
          
          //  Saving details of Eachuser in LocalStorage
          localStorage.setItem("users", JSON.stringify(usersWithFav)); 
          
        } catch (error) {
          console.error("Error fetching users:", error);
        }
      };
      fetchData();
    }
  }, []);

  //  Keep localStorage updated
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users]);

  // Handlers
  // Adding Favourite & removing Favorite
  const handleToggleFavorite = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, favorite: !user.favorite } : user
      )
    );
  };

  //Deleteing the User 
  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData(user);
    setIsModalOpen(true);
  };

  // Controlled input
  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  // Update user
  const handleSubmit = async (event) => {
    if (event) event.preventDefault();

    if (!editingUser) return;

    try {
      const apiUrl = `https://jsonplaceholder.typicode.com/users/${editingUser.id}`;
      const options={
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
      const response = await fetch(apiUrl, options);
      const updatedUser = await response.json();
      //updating user with new details 
      setUsers((prev) =>
        prev.map((user) => (user.id === editingUser.id ? updatedUser : user))
      );
      message.success("User updated successfully!");
      setIsModalOpen(false);
      setEditingUser(null);
      setFormData({ name: "", email: "", phone: "", website: "" });
    } catch (error) {
      console.error("Update failed:", error.message);
      message.error("Failed to update user");
    }
  };

  return (
    <>{
      isLoading ? (<Flex align="center" gap="middle" style={{display:"flex" , justifyContent:"center" ,alignItems:"center",height:"100vh"}}>
      <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
     </Flex>):(<div style={{ padding: "20px", backgroundColor:'#d9d9d9'}} >
      <Row gutter={[16, 16]}>
        {users.map((user) => (
          <Col key={user.id}  sm={12} md={8} xl={6}>
            <CardButton
              user={user}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleFavorite={handleToggleFavorite}
            />
          </Col>
        ))}
      </Row>

      {/* Edit Modal */}
      <Modal
        title="Edit User"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleSubmit}
      >  <hr/>
        <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column"}}>
          <label><span style={{color:"#f44336"}}>* </span>Name:</label>
          <input name="name" value={formData.name} onChange={handleChange} />
          <br/>
          <label><span style={{color:"#f44336"}}>* </span>Email:</label>
          <input name="email" value={formData.email} onChange={handleChange} />
          <br/>
          <label><span style={{color:"#f44336"}}>* </span>Phone:</label>
          <input name="phone" value={formData.phone} onChange={handleChange} />
          <br/>
          <label><span style={{color:"#f44336"}}>* </span>Website:</label>
          <input
            name="website"
            value={formData.website}
            onChange={handleChange}
          />

          {/* Hidden submit */}
          <hr/>
          <button type="submit" style={{ display: "none" }} />
        </form>
      </Modal>
    </div>)
    }
     
    
    
     
    </>
   
  )
};

export default App;