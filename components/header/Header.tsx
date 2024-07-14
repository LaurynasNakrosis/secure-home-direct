import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import Image from "next/image";
import CompanyLogo from "../../public/images/PC_Parts_Depot_Logo.jpg";
import DrawerButton from "@/components/DrawerButton";

const Header = () => {
  return (
    <header>
      <nav>
        <div className="navbar flex-col sm:flex-row sm:justify-between bg-base-300">
          <div className="flex flex-row justify-between items-center">
            <DrawerButton />
            <Link
              href="/"
              className="my-2 btn btn-ghost text-xl flex items-center"
            >
              <Image
                className="rounded-full h-12 w-12"
                src={CompanyLogo}
                alt="PC Parts Depot Logo"
                width={500}
                height={500}
              />
              <span className="ml-2">PC Parts Depot</span>
            </Link>
          </div>
          <Menu />
        </div>
        {/* <div className="bg-base-300 block md:hidden text-center pb-3">
          <SearchBox />
        </div> */}
      </nav>
    </header>
  );
};

export default Header;
