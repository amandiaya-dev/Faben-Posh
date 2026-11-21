import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../context/useProducts';
import { useAuth } from '../../context/useAuth';
import { LogOut, Plus, Edit, Trash2, ArrowLeft } from 'lucide-react';

export default function Dashboard() {
  const { products, deleteProduct, updateProduct } = useProducts();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteProduct(id);
    }
  };

  const handleToggleStock = (id: string, currentStock: boolean) => {
    updateProduct(id, { in_stock: !currentStock });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="flex gap-3">
          <Link to="/" className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg transition-colors">
            <ArrowLeft className="w-4 h-4" /> View Store
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 border border-red-200 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h2 className="font-semibold text-gray-700">Products ({products.length})</h2>
          <Link to="/admin/product/new" className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" /> Add Product
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Product</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover bg-gray-100" />
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">GHS {product.price} / {product.unit}</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleToggleStock(product.id, product.in_stock)}
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${product.in_stock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                    >
                      {product.in_stock ? 'In Stock' : 'Sold Out'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link to={`/admin/product/${product.id}/edit`} className="text-blue-600 hover:text-blue-800 p-1">
                      <Edit className="w-4 h-4 inline" />
                    </Link>
                    <button onClick={() => handleDelete(product.id, product.name)} className="text-red-600 hover:text-red-800 p-1">
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}