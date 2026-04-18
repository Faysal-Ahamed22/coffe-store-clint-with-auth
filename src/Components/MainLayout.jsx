import { useContext, useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { AuthContext } from '../authprovider/AuthContext';

const navLinkClass = ({ isActive }) =>
    `btn btn-sm rounded-full px-5 normal-case ${isActive ? 'btn-warning text-black' : 'btn-ghost'
    }`;

const MainLayout = () => {
    const { user, logOutUser } = useContext(AuthContext);

    const userName = useMemo(() => {
        if (!user?.email) return '';
        return user.email.split('@')[0] || '';
    }, [user]);

    return (
        <div className="min-h-screen bg-base-200">
            <header className="sticky top-0 z-50 border-b border-base-300/70 bg-base-100/85 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
                    <NavLink to="/" className="text-2xl font-black tracking-wide text-amber-700">
                        Bean Atlas
                    </NavLink>

                    <div className="flex items-center gap-3">
                        <nav className="flex items-center gap-2">
                            <NavLink to="/" end className={navLinkClass}>
                                Home
                            </NavLink>
                            {user && (
                                <NavLink to="/addCoffee" className={navLinkClass}>
                                    Add Coffee
                                </NavLink>
                            )}
                        </nav>

                        <div className="hidden h-6 w-px bg-base-300 md:block" />

                        <div className="flex items-center gap-2">
                            {user ? (
                                <>
                                    <span className="badge badge-warning py-3 px-4 text-black">
                                        {userName}
                                    </span>
                                    <NavLink to="/users" className="btn btn-sm rounded-full px-5 normal-case btn-warning text-black">
                                        Users
                                    </NavLink>
                                    <button
                                        type="button"
                                        onClick={logOutUser}
                                        className="btn btn-sm rounded-full px-5 normal-case btn-outline"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/signin" className="btn btn-sm rounded-full px-5 normal-case btn-outline">
                                        Sign In
                                    </NavLink>
                                    <NavLink to="/signup" className="btn btn-sm rounded-full px-5 normal-case btn-warning text-black">
                                        Sign Up
                                    </NavLink>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;