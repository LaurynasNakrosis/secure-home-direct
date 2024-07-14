import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import Image from "next/image";
import CompanyLogo from "../../public/images/PC_Parts_Depot_Logo.jpg";
// import Menu from './Menu'
// import { SearchBox } from './SearchBox'

const Header = () => {
  return (
    <header>
      <nav>
        <div className="navbar flex-col sm:flex-row sm:justify-between bg-base-300">
          <div className="flex flex-row justify-between items-center ">
            {/* <label htmlFor="my-drawer" className="btn btn-square btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block w-5 h-5 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label> */}

            <Link href="/" className="my-2 btn btn-ghost text-xl">
              <Image
                className="rounded-full h-12 w-12"
                src={CompanyLogo}
                alt=""
                width={500}
                height={500}
              />
              PC Parts Depot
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
