import React, { useContext } from 'react';
import { AuthContext } from '../authprovider/AuthContext';
import Swal from 'sweetalert2';

const Signup = () => {

    const { creatUser } = useContext(AuthContext);
    const handleRegister = async (e) => {
        e.preventDefault();

        const form = e.target;
        const email = form.email.value;
        const pass = form.password.value;

        try {
            const result = await creatUser(email, pass);
            console.log(result.user);

            // Save new user info to db
            const newUser = { email };
            const response = await fetch('http://localhost:5000/user', {
                method: 'POST',
                headers: {
                    'content-type': 'application/json',
                },
                body: JSON.stringify(newUser),
            });

            const data = await response.json();
            console.log('user created to db', data);

            if (response.ok && data.insertedId) {
                await Swal.fire({
                    icon: 'success',
                    title: 'Registration Successful',
                    text: 'User data inserted successfully in the database.',
                    confirmButtonColor: '#d97706',
                });
                form.reset();
                return;
            }

            await Swal.fire({
                icon: 'error',
                title: 'Registration Failed',
                text: 'User account was created, but DB insert failed.',
            });
        } catch (error) {
            console.log(error);
            await Swal.fire({
                icon: 'error',
                title: 'Registration Failed',
                text: error.message || 'Something went wrong while registering.',
            });
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-base-100 shadow-xl rounded-xl p-8">
                {/* Title */}
                <h2 className="text-3xl font-bold text-center mb-2">
                    Create Account
                </h2>

                {/* Description */}
                <p className="text-center text-gray-500 mb-8">
                    Join us to start managing your coffee collection today.
                </p>

                {/* Form */}
                <form onSubmit={handleRegister} className="space-y-5">
                    {/* Email Input */}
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

                    {/* Password Input */}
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

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="btn btn-warning w-full text-black font-semibold mt-6"
                    >
                        Register
                    </button>
                </form>

                {/* Sign In Link */}
                <p className="text-center text-gray-600 mt-6">
                    Already have an account?{' '}
                    <a href="/signin" className="text-warning font-semibold hover:underline">
                        Sign In
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Signup;