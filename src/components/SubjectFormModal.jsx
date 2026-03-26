import { useEffect, useState } from 'react';

const defaultForm = {
    name: '',
    subjectCode: '',
    introduce: '',
};

function SubjectFormModal({ open, onClose, onSubmit, loading, isEdit, subject }) {
    const [formData, setFormData] = useState(defaultForm);
    const [error, setError] = useState('');

    useEffect(() => {
        if (open && isEdit && subject) {
            setFormData({
                name: subject.name || '',
                subjectCode: subject.subjectCode || '',
                introduce: subject.introduce || '',
            });
        } else if (open) {
            setFormData(defaultForm);
        }

        setError('');
    }, [open, isEdit, subject]);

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

        if (!formData.name.trim()) {
            setError('Tên môn học không được để trống.');
            return;
        }

        if (!formData.subjectCode.trim()) {
            setError('Mã môn học không được để trống.');
            return;
        }

        await onSubmit(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <div className="modal-card__header">
                    <h3>{isEdit ? 'Sửa môn học' : 'Thêm mới môn học'}</h3>
                    <button type="button" className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form className="student-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Tên môn học</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Mã môn học</label>
                            <input
                                name="subjectCode"
                                value={formData.subjectCode}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group form-group--full">
                            <label>Giới thiệu</label>
                            <textarea
                                name="introduce"
                                value={formData.introduce}
                                onChange={handleChange}
                                rows="4"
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

export default SubjectFormModal;