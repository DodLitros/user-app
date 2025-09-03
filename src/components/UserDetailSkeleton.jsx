export default function UserDetailSkeleton() {
  return (
    <div className="flex items-center justify-center h-full text-gray-400">
      <div className="w-full">
        <div className="flex flex-col items-center animate-pulse">
          {/* Logo skeleton */}
          <div className="bg-[#A2A7FF] rounded mb-2 mx-auto" style={{ width: 128, height: 40 }} />
          {/* Avatar skeleton */}
          <div className="bg-[#FFD117] rounded-full mb-2" style={{ width: 128, height: 128 }} />
          {/* Nombre */}
          <div className="bg-[#A2A7FF] rounded w-2/3 h-6 mt-4 mb-2" />
          {/* Email */}
          <div className="bg-[#A2A7FF] rounded w-1/2 h-4 mb-2" />
          {/* Teléfono */}
          <div className="bg-[#A2A7FF] rounded w-1/3 h-4 mb-2" />
        </div>
        {/* Info general */}
        <div className="mt-6 space-y-2 animate-pulse">
          <div className="bg-[#FFD117] rounded w-1/3 h-5 mb-2" />
          <div className="bg-[#A2A7FF] rounded w-1/4 h-4" />
          <div className="bg-[#A2A7FF] rounded w-1/6 h-4" />
        </div>
        {/* Login */}
        <div className="mt-6 border-t border-[#A2A7FF] pt-4 animate-pulse">
          <div className="bg-[#FFD117] rounded w-1/3 h-5 mb-2" />
          <div className="bg-[#A2A7FF] rounded w-1/4 h-4 mb-1" />
          <div className="bg-[#A2A7FF] rounded w-1/4 h-4" />
        </div>
        {/* Dirección */}
        <div className="mt-6 border-t border-[#A2A7FF] pt-4 animate-pulse">
          <div className="bg-[#FFD117] rounded w-1/3 h-5 mb-2" />
          <div className="bg-[#A2A7FF] rounded w-2/3 h-4 mb-1" />
          <div className="bg-[#A2A7FF] rounded w-1/2 h-4 mb-1" />
          <div className="bg-[#A2A7FF] rounded w-1/2 h-4 mb-1" />
          <div className="bg-[#A2A7FF] rounded w-1/4 h-4" />
        </div>
        {/* Registro */}
        <div className="mt-6 border-t border-[#A2A7FF] pt-4 animate-pulse">
          <div className="bg-[#FFD117] rounded w-1/3 h-5 mb-2" />
          <div className="bg-[#A2A7FF] rounded w-1/2 h-4 mb-1" />
          <div className="bg-[#A2A7FF] rounded w-1/3 h-4" />
        </div>
      </div>
    </div>
  );
}