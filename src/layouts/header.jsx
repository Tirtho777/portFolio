import React from "react";
import Container from "../componants/Container";
import Flex from "../componants/Flex";
import Image from "../componants/Image";
import logo from "../assets/logo.png";
import Button from "../componants/Button";

const Header = () => {
  return (
    <div className="bg-[#1A2235] py-6 border-b-2 border-[#2e3c5b]">
      <Container>
        <Flex className="justify-between items-center">
          <div>
            <Image imgSrc={logo} imgAlt="Logo" />
          </div>
            <ul>
              <Flex className="gap-x-10 text-white font-inter text-[15px] text-[#F1F5F9] font-medium">
                <li>Home</li>
              <li>About</li>
              <li>Skills</li>
              <li>Projects</li>
              <li>Experience</li>
              <li>Contact</li>
              </Flex>
            </ul>
          <div>
            <Button className="font-inter text-[15px] text-[#1A2235] font-semibold border-2 border-[#243049]" text="Download CV " />
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Header;