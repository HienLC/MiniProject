import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { clearAuth, getUser } from '../utils/storage';

function MainLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = getUser();

    const [isSubjectOpen, setIsSubjectOpen] = useState(false);

    useEffect(() => {
        if (
            location.pathname.startsWith('/subjects') ||
            location.pathname.startsWith('/chapters')
        ) {
            setIsSubjectOpen(true);
        }
    }, [location.pathname]);

    const handleLogout = () => {
        clearAuth();
        navigate('/login');
    };

    const toggleSubjectMenu = () => {
        setIsSubjectOpen((prev) => !prev);
    };

    return (
        <div className="app-shell">
            <header className="topbar topbar--full">
                <div className="topbar__left">
                    <div className="topbar__title">Mini Project</div>
                </div>

                <div className="topbar__right">
                    <div className="user-menu">
                        <div className="user-menu__trigger">
                            <span className="topbar__user">
                                {user?.fullName || user?.email || 'John Doe'}
                            </span>
                            <span className="user-menu__caret">▾</span>
                        </div>

                        <div className="user-menu__dropdown">
                            <NavLink
                                to="/profile"
                                className={({ isActive }) =>
                                    isActive ? 'user-menu__item user-menu__item--active' : 'user-menu__item'
                                }
                            >
                                Thông tin cá nhân
                            </NavLink>

                            <NavLink
                                to="/change-password"
                                className={({ isActive }) =>
                                    isActive ? 'user-menu__item user-menu__item--active' : 'user-menu__item'
                                }
                            >
                                Thay đổi mật khẩu
                            </NavLink>

                            <button
                                type="button"
                                className="user-menu__item user-menu__logout"
                                onClick={handleLogout}
                            >
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="layout">
                <aside className="sidebar">
                    <nav className="sidebar__nav">
                        <NavLink
                            to="/teachers"
                            className={({ isActive }) =>
                                isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                            }
                        >
                            Quản lý giảng viên
                        </NavLink>

                        <NavLink
                            to="/students"
                            className={({ isActive }) =>
                                isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                            }
                        >
                            Quản lý sinh viên
                        </NavLink>

                        <div className={`sidebar__group ${isSubjectOpen ? 'sidebar__group--open' : ''}`}>
                            <button
                                type="button"
                                className="sidebar__group-title sidebar__group-button"
                                onClick={toggleSubjectMenu}
                            >
                                <span>Môn học</span>
                                <span className="sidebar__group-arrow">
                                    {isSubjectOpen ? '⌃' : '⌄'}
                                </span>
                            </button>

                            {isSubjectOpen && (
                                <div className="sidebar__submenu">
                                    <NavLink
                                        to="/subjects"
                                        className={({ isActive }) =>
                                            isActive ? 'sidebar__sublink sidebar__sublink--active' : 'sidebar__sublink'
                                        }
                                    >
                                        Quản lý môn học
                                    </NavLink>

                                    <NavLink
                                        to="/chapters"
                                        className={({ isActive }) =>
                                            isActive ? 'sidebar__sublink sidebar__sublink--active' : 'sidebar__sublink'
                                        }
                                    >
                                        Quản lý chương
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    </nav>
                </aside>

                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;