const Navbar = () => {
  const menu = ["HOME", "ABOUT", "CONTACT"];

  return (
    <nav className="flex justify-between items-center px-6 md:px-20 py-5 shadow-sm">
      {/* Logo */}
      <div>
        <img src="https://th.bing.com/th/id/OIP._AvAun-G5-rYI23h59B06QHaEc?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="logo" className="w-20" />
      </div>

      {/* Menu */}
      <ul className="hidden md:flex gap-8 font-medium text-sm">
        {menu.map(item => (
          <li key={item} className="hover:text-red-500 cursor-pointer">{item}</li>
        ))}
      </ul>

      {/* Button */}
      <button className="bg-red-500 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-red-600">
        Login
      </button>
    </nav>
  );
};
export default Navbar;