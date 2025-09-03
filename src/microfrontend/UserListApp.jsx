import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

export default function UserListApp({ onUserSelect, perPage: initialPerPage = 20 }) {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage] = useState(initialPerPage);

    useEffect(() => {
        fetch("https://randomuser.me/api/?results=200")
            .then((res) => res.json())
            .then((data) => {
                const sorted = data.results.sort((a, b) =>
                    a.name.first.localeCompare(b.name.first, "es", { sensitivity: "base" })
                );
                setUsers(sorted);
            });
    }, []);

    // Filtro por búsqueda
    const filteredUsers = users.filter((u) =>
        `${u.name.first} ${u.name.last}`.toLowerCase().includes(search.toLowerCase())
    );

    // Paginación
    const start = (page - 1) * perPage;
    const paginatedUsers = filteredUsers.slice(start, start + perPage);

    return (
        <div className="rounded p-4 mt-4 shadow bg-[#070A4D]">
            <Pagination
                total={filteredUsers.length}
                perPage={perPage}
                current={page}
                onPageChange={setPage}
            />
            <SearchBar
                value={search}
                onChange={(val) => {
                    setSearch(val);
                    setPage(1); // resetear a la primera página cuando hago búsqueda
                }}
            />
            <div className="flex justify-center mt-4">
                <div className="w-full max-w-4xl overflow-x-auto">
                    <table className="w-full table-fixed min-w-[800px] rounded overflow-hidden">
                        <thead>
                            <tr className="bg-[#1722FF] text-white">
                                <th className="px-4 py-2">Foto de perfil</th>
                                <th className="px-4 py-2">Nombre</th>
                                <th className="px-4 py-2">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedUsers.map((u) => (
                                <tr
                                    key={u.login.uuid}
                                    className="hover:bg-[#A2A7FF] cursor-pointer transition"
                                    onClick={() => onUserSelect?.(u)}
                                    style={{ color: "#fff", borderBottom: "2px solid #A2A7FF" }}
                                >
                                    <td className="px-4 py-2 flex justify-center items-center">
                                        <img
                                            src={u.picture.thumbnail}
                                            alt="avatar"
                                            className="inline mr-2 rounded-full border-2 border-[#FFD117]"
                                        />
                                    </td>
                                    <td className="px-4 py-2 font-semibold">
                                        {u.name.first} {u.name.last}
                                    </td>
                                    <td className="px-4 py-2">{u.email}</td>
                                </tr>
                            ))}
                            {paginatedUsers.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="text-center text-[#FFD117] py-4">
                                        No se encontraron usuarios
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <Pagination
                total={filteredUsers.length}
                perPage={perPage}
                current={page}
                onPageChange={setPage}
            />
        </div>
    );
}
