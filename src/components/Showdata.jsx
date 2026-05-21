import React from "react";

function Showdata({ users }) {

    console.log(users);

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            {/* Heading */}
            <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
                User List
            </h1>

            {/* User Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {users.map((user) => (
                    <div
                        key={user.id}
                        className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300 text-center"
                    >

                        {/* User Image */}
                        <img
                            src={`https://i.pravatar.cc/150?img=${user.id}`}
                            alt={user.name}
                            className="w-28 h-28 rounded-full mx-auto border-4 border-blue-500 shadow-md"
                        />

                        {/* User Name */}
                        <h2 className="text-2xl font-semibold text-gray-800 mt-4">
                            {user.name}
                        </h2>

                        {/* Email */}
                        <p className="text-gray-600 mt-3">
                            📧 {user.email}
                        </p>

                        {/* Username */}
                        <p className="text-gray-500 mt-2">
                            👤 @{user.username}
                        </p>

                        {/* Company */}
                        <p className="text-sm text-blue-500 mt-2">
                            🏢 {user.company?.name}
                        </p>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default Showdata;