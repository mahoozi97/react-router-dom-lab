import React from "react";
import { Link } from "react-router";

export const Navbar = () => {
  return (
    <div>
      <Link to={"/"}>Home </Link>
      <Link to={"/mailboxes"}>Mailboxes </Link>
      <Link to={"/new-mailbox"}>New Mailbox </Link>

      
    </div>
  );
};
