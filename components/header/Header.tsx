import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import Image from "next/image";
import CompanyLogo from "../../public/images/PC_Parts_Depot_Logo.jpg";
import { SearchBox } from "./SearchBox";
// import Menu from './Menu'
// import { SearchBox } from './SearchBox'

const Header = () => {
  return (
    <header>
      <nav>
        <div className="navbar justify-between bg-base-300">
          <div className="flex flex-row justify-between ">
            <label htmlFor="my-drawer" className=" btn btn-square btn-ghost ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block w-5 h-5 stroke-current "
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>

            <Link
              href="/"
              className=" btn btn-ghost text-sm sm:text-lg ml-0.5 p-0.5"
            >
              <Image
                className="rounded-full h-10 w-10 sm:h-12 sm:w-12"
                src={CompanyLogo}
                alt=""
                width={200}
                height={200}
              />
              PC Parts Depot
            </Link>
          </div>
          <Menu />
        </div>
        <div className="bg-base-300 block md:hidden text-center pb-3">
          <SearchBox />
        </div>
      </nav>
    </header>
  );
};

export default Header;
