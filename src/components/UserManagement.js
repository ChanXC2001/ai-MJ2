import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Save,
  Eye,
  EyeOff,
  UserPlus,
  Shield,
} from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

const UserManagement = ({ theme = 'light', currentUser }) => {
  const [users, setUsers] = useState([
    {
      id: 1,
      username: 'admin',
      password: 'MJ88888',
      fullName: '管理员',
      department: 'IT部门',
      phone: '18620796703',
      role: 'admin',
      createdAt: '2025-08-05',
      status: 'active',
    },
    {
      id: 2,
      username: 'MJ01',
      password: 'MJ88888',
      fullName: '林越',
      department: '销售部',
      phone: '13856032968',
      role: 'user',
      createdAt: '2025-09-15',
      status: 'active',
    },
    {
      id: 3,
      username: 'MJ02',
      password: 'MJ88888',
      fullName: '李华建',
      department: '采购部',
      phone: '15927706593',
      role: 'user',
      createdAt: '2025-09-15',
      status: 'active',
    },
    {
      id: 4,
      username: 'MJ03',
      password: 'MJ88888',
      fullName: '王林',
      department: '技术部',
      phone: '15607065983',
      role: 'user',
      createdAt: '2025-10-15',
      status: 'active',
    },
    {
      id: 5,
      username: 'MJ04',
      password: 'MJ88888',
      fullName: '陈子杰',
      department: '技术部',
      phone: '18929485983',
      role: 'user',
      createdAt: '2025-10-15',
      status: 'active',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    fullName: '',
    department: '',
    phone: '',
    role: 'user',
  });

  // 过滤用户列表
  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery)
  );

  // 重置表单
  const resetForm = () => {
    setFormData({
      username: '',
      password: '',
      fullName: '',
      department: '',
      phone: '',
      role: 'user',
    });
    setShowPassword(false);
  };

  // 打开新增用户弹窗
  const handleAddUser = () => {
    resetForm();
    setShowAddModal(true);
  };

  // 打开编辑用户弹窗
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setFormData({
      username: user.username,
      password: user.password, // 显示原密码
      fullName: user.fullName,
      department: user.department,
      phone: user.phone,
      role: user.role,
    });
    setShowEditModal(true);
  };

  // 打开删除确认弹窗
  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setShowDeleteDialog(true);
  };

  // 保存新用户
  const handleSaveNewUser = () => {
    if (
      !formData.username ||
      !formData.password ||
      !formData.fullName ||
      !formData.phone
    ) {
      alert('请填写所有必填字段');
      return;
    }

    // 验证密码长度
    if (formData.password.length < 6) {
      alert('密码长度至少6位');
      return;
    }

    // 检查用户名是否已存在
    if (users.some((u) => u.username === formData.username)) {
      alert('用户名已存在');
      return;
    }

    const newUser = {
      id: Date.now(),
      username: formData.username,
      password: formData.password,
      fullName: formData.fullName,
      department: formData.department,
      phone: formData.phone,
      role: formData.role,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'active',
    };

    setUsers([...users, newUser]);
    setShowAddModal(false);
    resetForm();
  };

  // 保存编辑后的用户
  const handleSaveEditUser = () => {
    if (!formData.fullName || !formData.phone || !formData.password) {
      alert('请填写所有必填字段');
      return;
    }

    // 验证密码长度
    if (formData.password.length < 6) {
      alert('密码长度至少6位');
      return;
    }

    setUsers(
      users.map((user) =>
        user.id === selectedUser.id
          ? {
              ...user,
              fullName: formData.fullName,
              department: formData.department,
              phone: formData.phone,
              role: formData.role,
              password: formData.password,
            }
          : user
      )
    );

    setShowEditModal(false);
    setSelectedUser(null);
    resetForm();
  };

  // 确认删除用户
  const confirmDeleteUser = () => {
    if (selectedUser.username === currentUser.username) {
      alert('不能删除当前登录的用户');
      return;
    }

    setUsers(users.filter((user) => user.id !== selectedUser.id));
    setShowDeleteDialog(false);
    setSelectedUser(null);
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <div className="max-w-6xl mx-auto">
        {/* 顶部标题和操作栏 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3
                className={`text-lg font-semibold ${
                  theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                }`}
              >
                用户管理
              </h3>
              <p
                className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                共 {users.length} 个用户
              </p>
            </div>
          </div>

          <button
            onClick={handleAddUser}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>新增用户</span>
          </button>
        </div>

        {/* 搜索框 */}
        <div className="mb-6">
          <div className="relative">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索用户名、姓名、部门或手机号..."
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                theme === 'dark'
                  ? 'bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
              }`}
            />
          </div>
        </div>

        {/* 用户列表表格 */}
        <div
          className={`border rounded-lg overflow-hidden ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead
                className={theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}
              >
                <tr>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    用户名
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    姓名
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    部门
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    手机号
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    角色
                  </th>
                  <th
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    创建时间
                  </th>
                  <th
                    className={`px-6 py-3 text-right text-xs font-medium uppercase tracking-wider ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    操作
                  </th>
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  theme === 'dark' ? 'divide-gray-700' : 'divide-gray-200'
                }`}
              >
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className={
                      theme === 'dark'
                        ? 'hover:bg-gray-700'
                        : 'hover:bg-gray-50'
                    }
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`text-sm font-medium ${
                            theme === 'dark' ? 'text-gray-200' : 'text-gray-900'
                          }`}
                        >
                          {user.username}
                        </div>
                        {user.role === 'admin' && (
                          <Shield className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                    </td>
                    <td
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                      }`}
                    >
                      {user.fullName}
                    </td>
                    <td
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}
                    >
                      {user.department || '-'}
                    </td>
                    <td
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}
                    >
                      {user.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          user.role === 'admin'
                            ? 'bg-blue-100 text-blue-800'
                            : user.role === 'guest'
                            ? 'bg-gray-100 text-gray-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {user.role === 'admin'
                          ? '管理员'
                          : user.role === 'guest'
                          ? '访客'
                          : '用户'}
                      </span>
                    </td>
                    <td
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}
                    >
                      {user.createdAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleEditUser(user)}
                        className={`mr-3 ${
                          theme === 'dark'
                            ? 'text-blue-400 hover:text-blue-300'
                            : 'text-blue-600 hover:text-blue-900'
                        }`}
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user)}
                        disabled={user.username === currentUser.username}
                        className={`${
                          user.username === currentUser.username
                            ? 'text-gray-400 cursor-not-allowed'
                            : theme === 'dark'
                            ? 'text-red-400 hover:text-red-300'
                            : 'text-red-600 hover:text-red-900'
                        }`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users
                className={`h-12 w-12 mx-auto mb-4 ${
                  theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                }`}
              />
              <p
                className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}
              >
                没有找到符合条件的用户
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 新增用户弹窗 */}
      {showAddModal && (
        <UserFormModal
          theme={theme}
          title="新增用户"
          formData={formData}
          setFormData={setFormData}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          isEdit={false}
          onSave={handleSaveNewUser}
          onClose={() => {
            setShowAddModal(false);
            resetForm();
          }}
        />
      )}

      {/* 编辑用户弹窗 */}
      {showEditModal && (
        <UserFormModal
          theme={theme}
          title="编辑用户"
          formData={formData}
          setFormData={setFormData}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          isEdit={true}
          onSave={handleSaveEditUser}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUser(null);
            resetForm();
          }}
        />
      )}

      {/* 删除确认弹窗 */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false);
          setSelectedUser(null);
        }}
        onConfirm={confirmDeleteUser}
        title="删除用户"
        message={`确定要删除用户 "${selectedUser?.fullName}" 吗？此操作无法撤销。`}
      />
    </div>
  );
};

// 用户表单弹窗组件
const UserFormModal = ({
  theme,
  title,
  formData,
  setFormData,
  showPassword,
  setShowPassword,
  isEdit,
  onSave,
  onClose,
}) => {
  return (
    <>
      {/* 背景遮罩 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={onClose}
      ></div>

      {/* 弹窗内容 */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className={`rounded-xl shadow-2xl max-w-2xl w-full mx-auto transform ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 弹窗头部 */}
          <div
            className={`flex items-center justify-between p-6 border-b ${
              theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <UserPlus className="h-5 w-5 text-blue-600" />
              </div>
              <h3
                className={`text-lg font-semibold ${
                  theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                }`}
              >
                {title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className={`p-1 rounded-md transition-colors ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* 弹窗内容 */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 用户名 */}
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  用户名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  disabled={isEdit}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isEdit ? 'opacity-50 cursor-not-allowed' : ''
                  } ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="请输入用户名"
                />
              </div>

              {/* 密码 */}
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  密码 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className={`w-full px-3 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      theme === 'dark'
                        ? 'bg-gray-700 border-gray-600 text-gray-200'
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    placeholder="请输入密码"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                      theme === 'dark'
                        ? 'text-gray-400 hover:text-gray-200'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* 姓名 */}
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  姓名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="请输入姓名"
                />
              </div>

              {/* 手机号 */}
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  手机号 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="请输入手机号"
                />
              </div>

              {/* 部门 */}
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  部门
                </label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="请输入部门"
                />
              </div>

              {/* 角色 */}
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  角色
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-200'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="user">普通用户</option>
                  <option value="admin">管理员</option>
                  <option value="guest">访客</option>
                </select>
              </div>
            </div>
          </div>

          {/* 弹窗底部按钮 */}
          <div
            className={`flex items-center justify-end space-x-3 p-6 border-t ${
              theme === 'dark'
                ? 'border-gray-700 bg-gray-750'
                : 'border-gray-200 bg-gray-50'
            } rounded-b-xl`}
          >
            <button
              onClick={onClose}
              className={`px-4 py-2 text-sm font-medium border rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-gray-300 bg-gray-700 border-gray-600 hover:bg-gray-600'
                  : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50'
              }`}
            >
              取消
            </button>
            <button
              onClick={onSave}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>保存</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserManagement;
