import { Outlet, Link } from 'react-router-dom'
import Header from "./Header.jsx";
import Footer from './Footer.jsx';



export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            {/* Page Content */}
            <Outlet />
            
            <Footer />
        </div>
    )
}
