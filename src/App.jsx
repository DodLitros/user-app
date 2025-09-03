import React, { useState } from "react";
import UserListApp from "./microfrontend/UserListApp";
import UserDetail from "./microfrontend/UserDetail";
import UserDetailSkeleton from "./components/UserDetailSkeleton";

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="h-screen text-white relative">
      {/* Contenedor de la tabla */}
      <div className="h-full p-4 pr-[33%] overflow-y-auto">
        <UserListApp onUserSelect={setSelectedUser} perPage={20}/>
      </div>
      {/* Barra lateral fija a la derecha */}
      <div className="fixed top-0 right-0 h-full w-1/3 bg-[#1C1F70] p-6 overflow-y-auto shadow-lg">
        {selectedUser ? (
          <UserDetail user={selectedUser} />
        ) : (
          <UserDetailSkeleton/>
        )}
      </div>
    </div>
  );
}
