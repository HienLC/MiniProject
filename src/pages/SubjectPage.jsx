import { useEffect, useMemo, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import SubjectFormModal from '../components/SubjectFormModal';
import {
    createSubjectApi,
    deleteSubjectApi,
    getSubjectsApi,
    updateSubjectApi,
} from '../services/subjectService';

function SubjectPage() {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);

    const [openForm, setOpenForm] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState(null);

    const [openDelete, setOpenDelete] = useState(false);
    const [deleteSubject, setDeleteSubject] = useState(null);

    const totalPages = useMemo(() => {
        const pages = Math.ceil(total / limit);
        return pages > 0 ? pages : 1;
    }, [total, limit]);

    const fetchSubjects = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await getSubjectsApi(page, limit);
            setSubjects(response?.data || []);
            setTotal(response?.total || 0);
        } catch (err) {
            const message =
                err?.response?.data?.message || 'Không tải được danh sách môn học.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, [page]);

    const handleOpenAdd = () => {
        setSuccess('');
        setError('');
        setIsEdit(false);
        setSelectedSubject(null);
        setOpenForm(true);
    };

    const handleOpenEdit = (subject) => {
        setSuccess('');
        setError('');
        setIsEdit(true);
        setSelectedSubject(subject);
        setOpenForm(true);
    };

    const handleCloseForm = () => {
        setOpenForm(false);
        setSelectedSubject(null);
    };

    const handleSubmitForm = async (payload) => {
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            if (isEdit && selectedSubject?.id) {
                await updateSubjectApi(selectedSubject.id, payload);
                setSuccess('Cập nhật môn học thành công.');
            } else {
                await createSubjectApi(payload);
                setSuccess('Thêm mới môn học thành công.');
            }

            handleCloseForm();
            await fetchSubjects();
        } catch (err) {
            const message = err?.response?.data?.message || 'Thao tác thất bại.';
            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleAskDelete = (subject) => {
        setDeleteSubject(subject);
        setOpenDelete(true);
    };

    const handleConfirmDelete = async () => {
        if (!deleteSubject?.id) return;

        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            await deleteSubjectApi(deleteSubject.id);
            setSuccess('Xóa môn học thành công.');
            setOpenDelete(false);
            setDeleteSubject(null);

            const nextTotal = total - 1;
            const nextTotalPages = Math.max(1, Math.ceil(nextTotal / limit));

            if (page > nextTotalPages) {
                setPage(nextTotalPages);
            } else {
                await fetchSubjects();
            }
        } catch (err) {
            const message = err?.response?.data?.message || 'Xóa môn học thất bại.';
            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="student-page">
            <div className="page-card">
                <div className="page-card__header">
                    <div>
                        <h2>Quản lý môn học</h2>
                    </div>

                    <div className="page-card__actions">
                        <button
                            className="secondary-btn"
                            onClick={fetchSubjects}
                            disabled={loading}
                        >
                            Tải lại
                        </button>
                        <button className="primary-btn" onClick={handleOpenAdd}>
                            + Thêm mới
                        </button>
                    </div>
                </div>

                {(error || success) && (
                    <div className="message-group">
                        {error && <div className="message message--error">{error}</div>}
                        {success && <div className="message message--success">{success}</div>}
                    </div>
                )}

                <div className="table-topbar">
                    <span>Tổng số: {total}</span>
                    <span>{limit} / page</span>
                </div>

                {loading ? (
                    <Loading text="Đang tải danh sách môn học..." />
                ) : (
                    <div className="table-wrapper">
                        <table className="student-table">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Tên môn học</th>
                                    <th>Mã môn học</th>
                                    <th>Giới thiệu</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subjects.length > 0 ? (
                                    subjects.map((subject, index) => (
                                        <tr key={subject.id || subject._id}>
                                            <td>{(page - 1) * limit + index + 1}</td>
                                            <td>{subject.name}</td>
                                            <td>{subject.subjectCode}</td>
                                            <td>{subject.introduce || ''}</td>
                                            <td>
                                                <div className="action-group">
                                                    <button
                                                        className="table-btn table-btn--edit"
                                                        onClick={() => handleOpenEdit(subject)}
                                                    >
                                                        Sửa
                                                    </button>
                                                    <button
                                                        className="table-btn table-btn--delete"
                                                        onClick={() => handleAskDelete(subject)}
                                                    >
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="empty-row">
                                            Không có dữ liệu môn học.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="pagination">
                    <button
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page === 1 || loading}
                    >
                        Trang trước
                    </button>

                    <span>
                        Trang {page} / {totalPages}
                    </span>

                    <button
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={page === totalPages || loading}
                    >
                        Trang sau
                    </button>
                </div>
            </div>

            <SubjectFormModal
                open={openForm}
                onClose={handleCloseForm}
                onSubmit={handleSubmitForm}
                loading={submitting}
                isEdit={isEdit}
                subject={selectedSubject}
            />

            <ConfirmDialog
                open={openDelete}
                title="Xác nhận xóa"
                message={`Bạn có chắc muốn xóa môn học ${deleteSubject?.name || ''} không?`}
                onClose={() => setOpenDelete(false)}
                onConfirm={handleConfirmDelete}
                loading={submitting}
            />
        </div>
    );
}

export default SubjectPage;