import "../StylingComponents/FoundPages.css"
import { useState } from "react";
import axios from "axios";
function FoundPage() {

  const [input,setInput]=useState({
    itemName:"",
    description:"",
    location:"",
    contactNumber:""
  })

  const handleInput=(e)=>{
    setInput({
      ...input,[e.target.name]:e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    


    if(
      input.itemName === "" ||
      input.description === "" ||
      input.location === "" ||
      input.contactNumber === ""
    ){
      alert("Please enter all details");
      return;
    }

    const fetchData=async () => {
      try {
        await axios("http://localhost:3000/found",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          data:JSON.stringify(input)
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
    alert("Details submitted successfully!");

    console.log(input);

    setInput({
      itemName:"",
      description:"",
      location:"",
      contactNumber:""
    });
  }

  return (
    <>
      <div className="found-page">

        <h1 style={{fontSize:'60px'}}>Enter Details here ...</h1>

        <form className="found-form" onSubmit={handleSubmit}>

          <label htmlFor="itemName">Item Name:</label>
          <input
            name="itemName"
            type="text"
            placeholder="Item Name"
            value={input.itemName}
            onChange={handleInput}
          />

          <label htmlFor="description">Description:</label>
          <input
            name="description"
            type="text"
            placeholder="Description"
            value={input.description}
            onChange={handleInput}
          />

          <label htmlFor="location">Location:</label>
          <input
            name="location"
            type="text"
            placeholder="Location"
            value={input.location}
            onChange={handleInput}
          />

          <label htmlFor="contactNumber">Contact Number:</label>
          <input
            name="contactNumber"
            type="tel"
            placeholder="Contact Number"
            value={input.contactNumber}
            onChange={handleInput}
          />

          <button type="submit">Submit</button>

        </form>
      </div>
    </>
  )
}

export default FoundPage;