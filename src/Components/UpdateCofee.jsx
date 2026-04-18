import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const UpdateCofee = () => {
    const navigate = useNavigate();
    const cofee = useLoaderData() || {};
    const { _id, name, chef, supplier, taste, category, details, photo } = cofee;
    const handleUpdate = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const chef = form.chef.value;
        const supplier = form.supplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photo = form.photo.value;

        const upadtedCoffe = {
            _id,
            name,
            chef,
            supplier,
            taste,
            category,
            details,
            photo,
        };

        console.log(upadtedCoffe);

        fetch(`http://localhost:5000/coffe/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(upadtedCoffe),
        })
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                Swal.fire({
                    icon: 'success',
                    title: 'Updated successfully',
                    text: 'Coffee information has been updated.',
                    confirmButtonText: 'Done',
                    confirmButtonColor: '#d97706',
                    background: '#fffaf0',
                    color: '#111827',
                });
                navigate('/', { replace: true });
            });

    }

    return (
        <div>
            <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
                <div className="w-full max-w-5xl bg-base-100 shadow-xl rounded-xl p-10">
                    <h2 className="text-3xl font-bold text-center mb-4">
                        Update Coffee
                    </h2>

                    <p className="text-center text-gray-500 mb-10">
                        Edit the coffee details below and save the updated information.
                    </p>

                    <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="form-control">
                            <label className="label mx-3">Name</label>
                            <input type="text" name="name" defaultValue={name} placeholder="Enter coffee name" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Chef</label>
                            <input type="text" name="chef" defaultValue={chef} placeholder="Enter coffee chef" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Supplier</label>
                            <input type="text" name="supplier" defaultValue={supplier} placeholder="Enter coffee supplier" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Taste</label>
                            <input type="text" name="taste" defaultValue={taste} placeholder="Enter coffee taste" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Category</label>
                            <input type="text" name="category" defaultValue={category} placeholder="Enter coffee category" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Details</label>
                            <input type="text" name="details" defaultValue={details} placeholder="Enter coffee details" className="input input-bordered" />
                        </div>

                        <div className="form-control md:col-span-2">
                            <label className="label mx-3">Photo</label>
                            <input type="text" name="photo" defaultValue={photo} placeholder="Enter photo URL" className="input input-bordered" />
                        </div>

                        <div className="md:col-span-2 mt-4">
                            <button type="submit" className="btn btn-warning w-full text-black font-semibold">
                                Update
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateCofee;