import { useState } from "react";

function Dashboard() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const result = await res.json();
    setData(result);
  };

  return (

    
    <div>
      <div className="navbar">
      <h2 className="logo">Dashboard</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Dashboard</a>
        <a href="#">Files</a>
        <a href="#">Contact</a>
      </div>
    </div>
      <button onClick={fetchData} id="fetch_button">Fetch API</button>

      {data.map((item) => (
        <div class="fetch_data">
        <p key={item.id}><p><strong id="email">Name:</strong>{item.name}</p></p>  &nbsp;&nbsp;&nbsp; <p><p><strong id="email">Email:</strong>{item.email}</p></p>
        </div>
      ))}  
    </div>
  );
}

export default Dashboard;