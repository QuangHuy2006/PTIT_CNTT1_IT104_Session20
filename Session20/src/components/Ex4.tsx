import { useEffect, useState } from 'react'

export default function Ex3() {
    const [name, setName] = useState("");
    const [input, setInput] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    }
    useEffect(() => {
        setName(input);
    });
  return (
    <div style={{display: "flex", flexDirection: "column"}}>
    <span>Chào mừng {name ? name : "bạn"} đến với trang của chúng tôi</span>
    <input type="text" placeholder="Name..." onChange={handleChange} style={{width: "fit-content", alignSelf: "center"}}/>
    </div>
  )
}
