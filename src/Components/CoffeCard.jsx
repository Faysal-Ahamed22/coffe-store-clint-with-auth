import React from 'react';
import { Link } from 'react-router-dom';

const CoffeCard = ({ _id, photo, name, chef, taste, onDelete, canManage }) => {

    const handleDelet = async (_id) => {
        const { default: Swal } = await import('sweetalert2');

        const result = await Swal.fire({
            title: 'Are you sure?',
            text: 'You will not be able to recover this coffee!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, delete it!'
        });

        if (!result.isConfirmed) return;

        try {
            const response = await fetch(`http://localhost:5000/coffe/${_id}`, {
                method: 'DELETE'
            });
            const data = await response.json();

            if (response.ok) {
                onDelete?.(_id);
                await Swal.fire({
                    title: 'Deleted!',
                    text: 'Coffee has been deleted successfully.',
                    icon: 'success'
                });
            } else {
                await Swal.fire({
                    title: 'Delete failed',
                    text: data?.message || 'Something went wrong while deleting.',
                    icon: 'error'
                });
            }
        } catch (error) {
            await Swal.fire({
                title: 'Network error',
                text: 'Could not connect to server.',
                icon: 'error'
            });
            console.error(error);
        }
    }

    return (
       <div className="card group overflow-hidden border border-base-300/70 bg-base-100 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <figure className="relative h-64 overflow-hidden bg-base-200">
            <img
                src={photo}
                alt={name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <div className="badge badge-warning border-none text-black shadow-md">
                    Fresh Coffee
                </div>
                <div className="badge badge-outline border-white/40 bg-black/20 text-white backdrop-blur-sm">
                    {taste}
                </div>
            </div>
        </figure>

        <div className="card-body gap-4 p-6">
            <div className="space-y-1">
                <h3 className="card-title text-2xl font-bold text-base-content">
                    {name}
                </h3>
                <p className="text-sm text-base-content/60">
                    A smooth, aromatic cup made for a bold coffee moment.
                </p>
            </div>

            <div className="rounded-2xl bg-base-200/70 p-4">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-base-content/60">Chef</span>
                    <span className="text-sm font-semibold text-base-content">{chef}</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
                <button
                    type="button"
                    className="btn btn-sm btn-info text-white"
                >
                    View
                </button>
                {canManage && (
                    <Link
                        to={`/updateCoffee/${_id}`}
                        className="btn btn-sm btn-warning text-black"
                    >
                        Edit
                    </Link>
                )}
                {canManage && (
                    <button
                        type="button"
                        className="btn btn-sm btn-error text-white"
                        onClick={() => handleDelet(_id)}
                    >
                        Delete
                    </button>
                )}
            </div>
        </div>
       </div>
    );
};

export default CoffeCard;