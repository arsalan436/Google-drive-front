function Navbar() {
  return (
    <div className="h-14 bg-white shadow flex items-center justify-between px-4">
      {/* Left: Logo */}
      <div className="font-bold text-xl text-blue-600">MyDrive</div>

      {/* Center: Search */}
      <input
        type="text"
        placeholder="Search in Drive"
        className="border rounded-lg px-3 py-1 w-1/3"
      />

      {/* Right: User */}
      <div className="flex items-center space-x-3">
        <img
          src="https://via.placeholder.com/32"
          alt="User"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </div>
  );
}

export default Navbar;
