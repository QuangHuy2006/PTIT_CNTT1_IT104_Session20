import "./style.css"
export default function Ex6() {
    const handleShow = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        (document.querySelector(".window") as HTMLDivElement).style.visibility = "unset";
    }
    const handleHidden = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        (document.querySelector(".window") as HTMLDivElement).style.visibility = "hidden";
    }
  return (
    <div>
        <h1>Ứng dụng React với modal và Focus Input</h1>
        <button onClick={handleShow}>Mở Modal</button>
        <div style={{visibility: "hidden"}} className='window'>
            <form>
                <span>Đăng nhập</span>
                <input placeholder="Nhập tên người dùng"/>
                <button onClick={handleHidden}>Đóng</button>
            </form>
        </div>
    </div>
  )
}
