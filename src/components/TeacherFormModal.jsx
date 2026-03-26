import { useEffect, useState } from 'react';

const defaultForm = {
    fullName: '',
    identityCode: '',
    email: '',
    department: '',
    password: '',
    phoneNumber: '',
};

function TeacherFormModal({ open, onClose, onSubmit, loading, isEdit, teacher }) {
    const [formData, setFormData] = useState(defaultForm);
    const [error, setError] = useState('');

    useEffect(() => {
        if (open && isEdit && teacher) {
            setFormData({
                fullName: teacher.fullName || '',
                identityCode: teacher.identityCode || '',
                email: teacher.email || '',
                department: teacher.department || '',
                password: '',
                phoneNumber: teacher.phoneNumber || '',
            });
        } else if (open) {
            setFormData(defaultForm);
        }

        setError('');
    }, [open, isEdit, teacher]);

    if (!open) return null;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (!formData.fullName.trim()) {
            setError('Họ tên không được để trống.');
            return;
        }

        if (!formData.identityCode.trim()) {
            setError('Mã cán bộ không được để trống.');
            return;
        }

        if (!formData.email.trim()) {
            setError('Email không được để trống.');
            return;
        }

        if (!formData.department.trim()) {
            setError('Đơn vị không được để trống.');
            return;
        }

        if (!formData.phoneNumber.trim()) {
            setError('Số điện thoại không được để trống.');
            return;
        }

        if (!isEdit && !formData.password.trim()) {
            setError('Mật khẩu không được để trống.');
            return;
        }

        await onSubmit(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <div className="modal-card__header">
                    <h3>{isEdit ? 'Sửa giảng viên' : 'Thêm mới giảng viên'}</h3>
                    <button type="button" className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form className="student-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Họ tên</label>
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Mã cán bộ</label>
                            <input
                                name="identityCode"
                                value={formData.identityCode}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Đơn vị</label>
                            <input
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Số điện thoại</label>
                            <input
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                {isEdit ? 'Mật khẩu mới (không bắt buộc)' : 'Mật khẩu'}
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {error && <div className="form-error">{error}</div>}

                    <div className="modal-actions">
                        <button type="button" className="secondary-btn" onClick={onClose}>
                            Hủy
                        </button>
                        <button type="submit" className="primary-btn" disabled={loading}>
                            {loading ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Thêm mới'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TeacherFormModal;