import React, { useReducer } from "react";
type State = { name: string; email: string };
type Action =
  | { type: "changeNameValue"; payload: string }
  | { type: "changeEmailValue"; payload: string };
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "changeNameValue":
      return { ...state, name: action.payload };
    case "changeEmailValue":
      return { ...state, email: action.payload };
      default:
        return state
  }
}
export default function Ex1() {
  const [state, dispatch] = useReducer(reducer, {name: "", email: ""});
  return (
    <div>
      <h1>Kiểm tra input</h1>
      <div>
        <input type="text" onChange={(e: React.ChangeEvent<HTMLInputElement>) => dispatch({type: "changeNameValue", payload: e.target.value})}></input>
      </div>
      <div>
        <input type="text" onChange={(e: React.ChangeEvent<HTMLInputElement>) => dispatch({type: "changeEmailValue", payload: e.target.value})}></input>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <>
          <span>Tên: {state.name !== "" ? state.name : "(chưa nhập)"}</span>
          <span>Email: {state.email !== "" ? state.email : "(chưa nhập)"}</span>
        </>
      </div>
    </div>
  );
}
