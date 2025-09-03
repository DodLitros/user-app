import React from "react";

export default function UserDetail({ user }) {
    if (!user) return null;

    return (
        <div>
            {/* Avatar */}
            <div className="flex flex-col items-center">
                <img
                    src="https://domina.com.co/wp-content/uploads/2021/09/Logo-blanco-250.png"
                    alt="Logo"
                    className="max-w-[128px] w-full h-auto mb-2 mx-auto"
                />
                <img
                    src={user.picture.large}
                    alt="avatar"
                    className="w-32 h-32 rounded-full border-4 border-[#FFD117]"
                />
                <h2 className="mt-4 text-2xl font-bold text-[#FFD117]">
                    {user.name.first} {user.name.last}
                </h2>
                <p className="text-[#A2A7FF]">{user.email}</p>
                <p><span className="font-semibold text-[#A2A7FF]">Teléfono:</span> {user.phone}</p>
            </div>

            {/* Info general */}
            <div className="mt-6 space-y-2">
                <h3 className="font-semibold text-lg mb-2">Información general</h3>
                <p><span className="font-semibold">Género:</span> {user.gender}</p>
                <p><span className="font-semibold">Edad:</span> {user.dob.age}</p>
            </div>

            {/* Login */}
            <div className="mt-6 border-t border-[#A2A7FF] pt-4">
                <h3 className="font-semibold text-lg mb-2">Login</h3>
                <p><span className="font-semibold">Usuario:</span> {user.login.username}</p>
                <p><span className="font-semibold">Contraseña:</span> {user.login.password}</p>
            </div>

            {/* Dirección */}
            <div className="mt-6 border-t border-[#A2A7FF] pt-4">
                <h3 className="font-semibold text-lg mb-2">Dirección</h3>
                <p>{user.location.street.number} {user.location.street.name}</p>
                <p>{user.location.country}</p>
                <p>{user.location.city}, {user.location.state}</p>
                <p> <span className="font-semibold">ZIP code:</span>{" "} {user.location.postcode}</p>
            </div>

            {/* Registro */}
            <div className="mt-6 border-t border-[#A2A7FF] pt-4">
                <h3 className="font-semibold text-lg mb-2">Registro</h3>
                <p>
                    <span className="font-semibold">Fecha:</span>{" "}
                    {new Date(user.registered.date).toLocaleDateString()}
                </p>
                <p>
                    <span className="font-semibold">Antigüedad:</span>{" "}
                    {user.registered.age} años
                </p>
            </div>
        </div>
    );
}
