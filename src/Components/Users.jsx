import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';

const Users = () => {
    const loadedUser = useLoaderData() || [];
    const [users, setUsers] = useState(loadedUser);

    const handleDelete = async (_id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: 'This user will be deleted permanently.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, delete it',
        });

        if (!result.isConfirmed) return;

        try {
            const response = await fetch(`http://localhost:5000/user/${_id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (response.ok) {
                setUsers((currentUsers) => currentUsers.filter((user) => user._id !== _id));

                await Swal.fire({
                    title: 'Deleted!',
                    text: 'User has been deleted successfully.',
                    icon: 'success',
                });

                return;
            }

            await Swal.fire({
                title: 'Delete failed',
                text: data?.message || 'Something went wrong while deleting the user.',
                icon: 'error',
            });
        } catch (error) {
            await Swal.fire({
                title: 'Network error',
                text: 'Could not connect to the server.',
                icon: 'error',
            });
            console.error(error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-base-content">Users</h2>
                <p className="text-base-content/60">
                    All registered users loaded from the database.
                </p>
            </div>

            {users.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 p-8 text-center shadow-sm">
                    <p className="text-lg font-semibold text-base-content">No users found</p>
                    <p className="mt-2 text-base-content/60">User records will appear here once they are added.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {users.map((user, index) => (
                        <div
                            key={user?._id || user?.email || index}
                            className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
                        >
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                                User {index + 1}
                            </p>
                            <div className="mt-3 rounded-xl bg-base-200 px-4 py-3">
                                <p className="text-sm text-base-content/60">Email</p>
                                <p className="break-all text-base font-semibold text-base-content">
                                    {user?.email}
                                </p>
                            </div>

                            <div className="mt-4 flex gap-3">
                                <button type="button" className="btn btn-sm flex-1 btn-warning text-black">
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-sm flex-1 btn-error text-white"
                                    onClick={() => handleDelete(user?._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Users;