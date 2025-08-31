import React, { useState } from "react";

export default function Ex1() {
    const [error, setError] = useState<string>("");
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(e.target.value.length > 5){
            setError("Chuỗi nhập vào dài hơn 5 ký tự!")
        }else setError("");
    }
  return (
    <div>
      <h1>Kiểm tra độ dài chuỗi nhập vào</h1>
      <div>
        <input type="text" onChange={handleInput}></input>
      </div>
      <span>{error}</span>
    </div>
  );
}
