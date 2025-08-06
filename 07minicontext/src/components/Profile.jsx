import React from "react";
import UserContext from "../context/UserContext";
import { useContext } from "react";

export default function Profile() {
  const { user } = useContext(UserContext);

  if (!user) return <div>Please logim</div>;
  return <div>We lcome{user.username}</div>;
}
