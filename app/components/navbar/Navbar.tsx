import React from "react";
import Container from "../Container";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <div className="fixed w-full bg-white z-10 shadow-sm">
      <div className="border-b-[1px] py-4">
        <Container>
          <div className="flex flex-row items-center gap-3 md:gap-0">
            <Logo />
          </div>
        </Container>
      </div>
    </div>
  );
}
