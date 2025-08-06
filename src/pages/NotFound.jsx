const NotFound = () => {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100 text-gray-700">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className="text-lg mb-6">Oops! Page not found.</p>
          <a href="/" className="text-blue-500 underline">Go back to homepage</a>
        </div>
      </div>
    );
  };
  
  export default NotFound;
  