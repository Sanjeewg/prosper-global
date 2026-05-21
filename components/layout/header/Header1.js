import Link from "next/link"
import Menu from "../Menu"
import MobileMenu from "../MobileMenu"

export default function Header1({ scroll, navHidden, isMobileMenu, handleMobileMenu, isSidebar, handlePopup, handleSidebar }) {
    return (
        <>
            <header className={`main-header main-header-one ${navHidden ? "nav-hidden" : ""}`}>
                <div className="nav-float-wrapper">
                    <div className={`nav-pill ${scroll ? "nav-pill--sticky" : ""}`}>
                        {/* Logo */}
                        <div className="nav-pill__logo">
                            <Link href="/"><img className="site-logo" src="assets/img/resource/logo-1.png" alt="Prosper Global Holdings"/></Link>
                        </div>

                        {/* Links */}
                        <div className="nav-pill__menu">
                            <div className="navbar-wrap main-menu">
                                <Menu/>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="nav-pill__cta">
                            <Link className="thm-btn nav-pill__btn" href="/contact">
                                <span className="txt">Book a Consultation</span>
                            </Link>
                        </div>

                        {/* Mobile toggler */}
                        <div className="mobile-nav-toggler" onClick={handleMobileMenu}><i className="fas fa-bars"></i></div>
                    </div>
                </div>
                <MobileMenu handleMobileMenu={handleMobileMenu} isSidebar={isSidebar} handleSidebar={handleSidebar} />
            </header>
        </>
    )
}
