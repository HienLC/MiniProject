import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { clearAuth, getUser } from '../utils/storage';

function MainLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = getUser();

    const handleLogout = () => {
        clearAuth();
        navigate('/login');
    };

    const isSubjectGroupActive =
        location.pathname.startsWith('/subjects') ||
        location.pathname.startsWith('/chapters');

    return (
        <div className="app-shell">
            <header className="topbar topbar--full">
                <div className="topbar__left">
                    <div className="topbar__title">Mini Project</div>
                </div>

                <div className="topbar__right">
                    <div className="topbar__user">
                        {user?.fullName || user?.email || 'John Doe'}
                    </div>
                    <button className="logout-btn" onClick={handleLogout}>
                        Đăng xuất
                    </button>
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

                        <div className={`sidebar__group ${isSubjectGroupActive ? 'sidebar__group--open' : ''}`}>
                            <div className="sidebar__group-title">
                                <span>Môn học</span>
                                <span className="sidebar__group-arrow">⌃</span>
                            </div>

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