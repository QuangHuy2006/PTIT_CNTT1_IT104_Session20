import { useEffect, useState } from 'react'

export default function Ex3() {
    const [welcome, setWelcome] = useState("");
    useEffect(() => {
        setWelcome("Chào mừng bạn đến với ứng dụng của chúng tôi");
    }, []);
  return (
    <h1>
      {welcome}
    </h1>
  )
}
