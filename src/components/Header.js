import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

function Header() {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openPages, setOpenPages] = useState(false); // <-- NEW state

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeDropdown = () => setOpenPages(false);

    return (
        <>
            {/* Desktop Header */}
            <div className='h-[85px] hidden md:flex px-4 justify-between 
                            fixed top-0 w-full bg-opacity-80 bg-bgback z-[999] shadow-md'>

                <img className='ps-8' src='./assist/Logos.png' alt='logo' />

                <div className='flex text-black cursor-pointer items-center md:gap-14 lg:gap-20 font-bold text-xl pr-10'>
                    <NavLink to='/'> <p>Home</p></NavLink>

                    {/* ---- UPDATED DROPDOWN ---- */}
                    <div
                        className="relative"
                        onMouseEnter={() => setOpenPages(true)}
                        onMouseLeave={() => setOpenPages(false)}
                    >
                        <p className="cursor-pointer">Pages</p>

                        {openPages && (
                            <div className="absolute font-desc z-50 -left-3 mt-1
                                    bg-opacity-70 bg-white text-black shadow-lg 
                                    rounded-lg w-48 py-2">

                                <NavLink to='/bookapoiment' onClick={closeDropdown}>
                                    <p className="pagedrop">
                                        Book Appointment
                                    </p>
                                </NavLink>

                                <NavLink to='/Gallery' onClick={closeDropdown}>
                                    <p className="pagedrop">
                                        Gallery
                                    </p>
                                </NavLink>

                                <NavLink to='/Review' onClick={closeDropdown}>
                                    <p className="pagedrop">
                                        Review
                                    </p>
                                </NavLink>
                            </div>
                        )}
                    </div>

                    <NavLink to='/About'><p>About</p></NavLink>
                    <NavLink to='/contact'><p>Contact</p></NavLink>
                    <p>User</p>
                </div>
            </div>

            {/* Mobile Header */}
            <div className="flex md:hidden h-[70px] px-4 pr-5 justify-between items-center fixed top-0 w-full bg-bgback  z-[999] ">
                <img className="h-16" src="./assist/Logos.png" alt="logo" />
                <button className='text-heading' onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden fixed top-[70px] left-0 w-full h-screen bg-black bg-opacity-85 z-50 transform transition-transform duration-300 ease-in-out ${
                    isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
                }`}
            >
                <div className="flex flex-col ps-1 pt-6 text-white">
                    <NavLink onClick={toggleMobileMenu} to="/" className="mobile-header">Home</NavLink>
                    <NavLink onClick={toggleMobileMenu} to="/bookapoiment" className="mobile-header">Book Appointment</NavLink>
                    <NavLink onClick={toggleMobileMenu} to="/Gallery" className="mobile-header">Gallery</NavLink>
                    <NavLink onClick={toggleMobileMenu} to='/Review'><p className="mobile-header">Review</p></NavLink>
                    <NavLink onClick={toggleMobileMenu} to="/About" className="mobile-header">About</NavLink>
                    <NavLink onClick={toggleMobileMenu} to="/contact" className="mobile-header">Contact</NavLink>
                    <p className="mobile-header">User</p>
                </div>
            </div>
        </>
    );
}

export default Header;
