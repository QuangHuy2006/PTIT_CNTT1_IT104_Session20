import { useState } from "react";

export default function DemoUseState() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [sex, setSex] = useState("");
  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };
  const handleAddress = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value);
  };
  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) =>{
    e.preventDefault();
    const newUser = {name: {name}, email: {email}, address: {address}, gender: {sex}};
    console.log(newUser);
   setAddress("") 
   setName("")
   setEmail("") 
   setSex("") 
  }
  const handleGender = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSex(e.target.value);
  }

  return (
    <form style={{ display: "flex", flexDirection: "column", border: "1px solid black", borderRadius: "8px", padding: "20px"}}>
      <label>Name</label>
      <input onChange={handleName} type="text" placeholder="Name" value={name}/>
      <label>Email</label>
      <input onChange={handleEmail} type="email" placeholder="Email" value={email}/>
      <div>
        <label style={{display: "block"}}>Sex</label>
        <input type="radio" name="sex" value="Male" onChange={handleGender}/>
        Male
        <input type="radio" name="sex" value="Female" onChange={handleGender}/>
        Female
      </div>
      <label>Address</label>
      <input onChange={handleAddress} type="text" placeholder="Address" value={address}/>
      <button onClick={handleSubmit}>Submit</button>
    </form>
  );
}
