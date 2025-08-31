import React, { useState, useRef } from "react";

export default function Ex1() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [show, setShow] = useState(false);
  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setShow(false);
  };
  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setShow(false);
  };
  const handleSubmit = () => {
    setShow(true);
  };
  const input = useRef<HTMLInputElement>(null);
  
  return (
    <div>
      <h1>Kiểm tra input</h1>
      <div>
        <input type="text" onChange={handleName}></input>
      </div>
      <div>
        <input type="text" onChange={handleEmail}></input>
      </div>
      <button onClick={handleSubmit}>Submit</button>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {show === true ? (
          <>
            <span>Tên: {name}</span>
            <span>Email: {email}</span>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}
