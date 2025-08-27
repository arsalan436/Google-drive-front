function Body({ children }) {
  return (
    <div className="flex-1 bg-gray-50 p-4 overflow-y-auto">
      {children}
    </div>
  );
}

export default Body;
