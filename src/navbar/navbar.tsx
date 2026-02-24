import {Link} from 'react-router-dom';

import logo from '../assets/logo.png';
import './navbar.css';

export function NavBar(){
    return (
        <div className='navbar'>
            <nav className='nav'>
                <Link className='link' to='/home'>
                    <img className='logo' src={logo}/>
                </Link>
                <Link className='link' to='/home'>Home</Link>
                <Link className='link' to='/jobs'>Jobs</Link>
                <Link className='link' to='/about'>About Us</Link>
            </nav>
        </div>
    );
}