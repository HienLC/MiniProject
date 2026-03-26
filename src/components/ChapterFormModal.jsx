import { useEffect, useState } from 'react';

const defaultForm = {
    name: '',
    subjectId: '',
    chapterNumber: '',
};

function ChapterFormModal({
    open,
    onClose,
    onSubmit,
    loading,
    isEdit,
    chapter,
    subjects = [],
}) {
    const [formData, setFormData] = useState(defaultForm);
    const [error, setError] = useState('');

    useEffect(() => {
        if (open && isEdit && chapter) {
            setFormData({
                name: chapter.name || '',
                subjectId: chapter.subjectId?.id || chapter.subjectId?._id || '',
                chapterNumber: chapter.chapterNumber || '',
            });
        } else if (open) {
            setFormData(defaultForm);
        }

        setError('');
    }, [open, isEdit, chapter]);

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
            setError('Tên chương không được để trống.');
            return;
        }

        if (!formData.subjectId) {
            setError('Bạn phải chọn môn học.');
            return;
        }

        if (formData.chapterNumber === '' || formData.chapterNumber === null) {
            setError('Số chương không được để trống.');
            return;
        }

        const selectedSubject = subjects.find(
            (item) => (item.id || item._id) === formData.subjectId
        );

        if (!selectedSubject) {
            setError('Không tìm thấy môn học đã chọn.');
            return;
        }

        const payload = {
            name: formData.name,
            subjectId: {
                _id: selectedSubject._id || selectedSubject.id,
                name: selectedSubject.name,
                subjectCode: selectedSubject.subjectCode,
                id: selectedSubject.id || selectedSubject._id,
            },
            chapterNumber: Number(formData.chapterNumber),
        };

        await onSubmit(payload);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <div className="modal-card__header">
                    <h3>{isEdit ? 'Sửa chương' : 'Thêm mới chương'}</h3>
                    <button type="button" className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form className="student-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Tên chương</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Môn học</label>
                            <select
                                name="subjectId"
                                value={formData.subjectId}
                                onChange={handleChange}
                            >
                                <option value="">-- Chọn môn học --</option>
                                {subjects.map((item) => (
                                    <option key={item.id || item._id} value={item.id || item._id}>
                                        {item.name} - {item.subjectCode}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Số chương</label>
                            <input
                                type="number"
                                name="chapterNumber"
                                value={formData.chapterNumber}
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

export default ChapterFormModal;