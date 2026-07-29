import React, { useState } from 'react';

function LoginForm() {
  // State for form inputs
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Track field touch state for validation styling
  const [errors, setErrors] = useState({});

  // Handle input field changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    
    // Clear error when user types
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple frontend validation
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Process backend authentication logic here
    console.log('Submitted Login Data:', formData);
    alert('Logged in successfully!');
  };

  return (
    <div className="bg-gray-50 flex items-center justify-center min-h-screen font-sans">
      {/* Login Container Box */}
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 w-full max-w-[440px] mx-4">
        
        <h2 className="text-[32px] font-medium text-center text-gray-900 mb-6">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          
          {/* Email Input Group */}
          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm mb-2">
              Email address
            </label>
            <input 
              type="email" 
              id="email" 
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email"
              className={`w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:border-[#86b7fe] focus:ring-4 focus:ring-blue-100 transition duration-150 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password Input Group */}
          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm mb-2">
              Password
            </label>
            <input 
              type="password" 
              id="password" 
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Password"
              className={`w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:border-[#86b7fe] focus:ring-4 focus:ring-blue-100 transition duration-150 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Login Button */}
          <button 
            type="submit" 
            className="w-full bg-[#0d6efd] text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 mt-2"
          >
            Login
          </button>
          
        </form>
      </div>
    </div>
  );
}

// Named or Default Export at the end of the file
export default LoginForm;