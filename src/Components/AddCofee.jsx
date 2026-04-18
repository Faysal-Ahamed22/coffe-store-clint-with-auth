import React from 'react';
import Swal from 'sweetalert2';

const AddCofee = () => {
    const onsubmitHandler = async (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const chef = form.chef.value;
        const supplier = form.supplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photo = form.photo.value;

        const coffeeData = {
            name, chef, supplier, taste, category, details, photo,
        };

        try {
            const response = await fetch('http://localhost:5000/coffe', {
                method: 'POST',
                headers: {
                    'content-type': 'application/json',
                },
                body: JSON.stringify(coffeeData),
            });

            const data = await response.json();
            console.log('Coffee saved:', data);

            if (response.ok) {
                await Swal.fire({
                    icon: 'success',
                    title: 'Coffee saved successfully',
                    text: 'The new coffee has been inserted into the database.',
                    confirmButtonText: 'Done',
                    confirmButtonColor: '#d97706',
                    background: '#fffaf0',
                    color: '#111827',
                });
                form.reset();
            }
        } catch (error) {
            console.error('Failed to save coffee:', error);
        }
    };

    return (
        <div>
            <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
                <div className="w-full max-w-5xl bg-base-100 shadow-xl rounded-xl p-10">

                    {/* Title */}
                    <h2 className="text-3xl font-bold text-center mb-4">
                        Add New Coffee
                    </h2>

                    {/* Description */}
                    <p className="text-center text-gray-500 mb-10">
                        It is a long established fact that a reader will be distracted by the readable
                        content of a page when looking at its layout.
                    </p>

                    {/* Form */}
                    <form onSubmit={onsubmitHandler} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Left Side */}
                        <div className="form-control">
                            <label className="label mx-3">Name</label>
                            <input type="text" name="name" placeholder="Enter coffee name" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Chef</label>
                            <input type="text" name="chef" placeholder="Enter coffee chef" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Supplier</label>
                            <input type="text" name="supplier" placeholder="Enter coffee supplier" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Taste</label>
                            <input type="text" name="taste" placeholder="Enter coffee taste" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Category</label>
                            <input type="text" name="category" placeholder="Enter coffee category" className="input input-bordered" />
                        </div>

                        <div className="form-control">
                            <label className="label mx-3">Details</label>
                            <input type="text" name="details" placeholder="Enter coffee details" className="input input-bordered" />
                        </div>

                        {/* Full width photo */}
                        <div className="form-control md:col-span-2">
                            <label className="label mx-3">Photo</label>
                            <input type="text" name="photo" placeholder="Enter photo URL" className="input input-bordered" />
                        </div>

                        {/* Button */}
                        <div className="md:col-span-2 mt-4">
                            <button type="submit" className="btn btn-warning w-full text-black font-semibold">
                                Add Coffee
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddCofee;