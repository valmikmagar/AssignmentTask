import { useQuery } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { contentApi } from '../api/content';
import { getToken, getUserRole, removeToken } from '../api/auth';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const token = getToken();
  const userRole = getUserRole();
  
  console.log('Dashboard - Token:', token ? 'present' : 'missing');
  console.log('Dashboard - Role:', userRole);

  const { data: publicData, isLoading: publicLoading } = useQuery('public', contentApi.getPublic);
  const { data: userData, isLoading: userLoading, error: userError } = useQuery(
    'user',
    contentApi.getUserContent,
    { 
      enabled: !!token && (userRole === 'USER' || userRole === 'ADMIN'),
      retry: false 
    }
  );
  const { data: adminData, isLoading: adminLoading, error: adminError } = useQuery(
    'admin',
    contentApi.getAdminContent,
    { 
      enabled: !!token && userRole === 'ADMIN',
      retry: false 
    }
  );

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800">Auth & RBAC App</h1>
              <span className="ml-4 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                Role: {userRole || 'None'}
              </span>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="ml-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Public Content Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Public Content</h3>
            {publicLoading ? (
              <p className="text-gray-500">Loading...</p>
            ) : (
              <p className="text-gray-600">{publicData}</p>
            )}
          </div>

          {/* User Content Card */}
          {(userRole === 'USER' || userRole === 'ADMIN') && (
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">User Content</h3>
              {userLoading ? (
                <p className="text-gray-500">Loading...</p>
              ) : userError ? (
                <p className="text-red-500">Access denied: {String(userError)}</p>
              ) : (
                <p className="text-gray-600">{userData}</p>
              )}
            </div>
          )}

          {/* Admin Content Card */}
          {userRole === 'ADMIN' && (
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Admin Content</h3>
              {adminLoading ? (
                <p className="text-gray-500">Loading...</p>
              ) : adminError ? (
                <p className="text-red-500">Access denied: {String(adminError)}</p>
              ) : (
                <p className="text-gray-600">{adminData}</p>
              )}
            </div>
          )}
        </div>

        {userRole !== 'ADMIN' && (
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-yellow-800">
              {userRole === 'USER' 
                ? 'You have USER access. Register as ADMIN to see admin content.' 
                : 'Please login to see role-based content.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

