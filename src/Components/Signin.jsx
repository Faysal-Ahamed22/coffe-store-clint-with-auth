import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../authprovider/AuthContext';
import Swal from 'sweetalert2';

const Signin = () => {
    const { signInUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/';

    const HandleLogin = (e) => {
        e.preventDefault();

        const form = e.target;
        const email = form.email.value;
        const pass = form.password.value;
        signInUser(email, pass)
        .then(async (res) => {
            console.log(res);
            Swal.fire({
                icon: 'success',
                title: 'Login Successful',
                text: 'You have logged in successfully.',
                confirmButtonColor: '#d97706',
            });
            form.reset();
            navigate(from, { replace: true });
        })
        .catch(error => {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
                text: 'Invalide email/password',
            });
        })
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-base-100 shadow-xl rounded-xl p-8">
                <h2 className="text-3xl font-bold text-center mb-2">
                    Welcome Back
                </h2>

                <p className="text-center text-gray-500 mb-8">
                    Login to continue managing your coffee collection.
                </p>

                <form onSubmit={HandleLogin} className="space-y-5">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Email Address</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            className="input input-bordered"
                            required
                        />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Password</span>
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            className="input input-bordered"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-warning w-full text-black font-semibold mt-6"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signin;