import { useEffect, useMemo, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import StudentFormModal from '../components/StudentFormModal';
import {
    createStudentApi,
    deleteStudentApi,
    getStudentsApi,
    updateStudentApi,
} from '../services/studentService';

function StudentPage() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);

    const [openForm, setOpenForm] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);

    const [openDelete, setOpenDelete] = useState(false);
    const [deleteStudent, setDeleteStudent] = useState(null);

    const totalPages = useMemo(() => {
        const pages = Math.ceil(total / limit);
        return pages > 0 ? pages : 1;
    }, [total, limit]);

    const fetchStudents = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await getStudentsApi(page, limit);
            setStudents(response?.data || []);
            setTotal(response?.total || 0);
        } catch (err) {
            const message =
                err?.response?.data?.message || 'Không tải được danh sách sinh viên.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, [page]);

    const handleOpenAdd = () => {
        setSuccess('');
        setError('');
        setIsEdit(false);
        setSelectedStudent(null);
        setOpenForm(true);
    };

    const handleOpenEdit = (student) => {
        setSuccess('');
        setError('');
        setIsEdit(true);
        setSelectedStudent(student);
        setOpenForm(true);
    };

    const handleCloseForm = () => {
        setOpenForm(false);
        setSelectedStudent(null);
    };

    const handleSubmitForm = async (payload) => {
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            if (isEdit && selectedStudent?.id) {
                const updatePayload = { ...payload };

                if (!updatePayload.password) {
                    delete updatePayload.password;
                }

                await updateStudentApi(selectedStudent.id, updatePayload);
                setSuccess('Cập nhật sinh viên thành công.');
            } else {
                await createStudentApi(payload);
                setSuccess('Thêm mới sinh viên thành công.');
            }

            handleCloseForm();
            await fetchStudents();
        } catch (err) {
            const message = err?.response?.data?.message || 'Thao tác thất bại.';
            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleAskDelete = (student) => {
        setDeleteStudent(student);
        setOpenDelete(true);
    };

    const handleConfirmDelete = async () => {
        if (!deleteStudent?.id) return;

        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            await deleteStudentApi(deleteStudent.id);
            setSuccess('Xóa sinh viên thành công.');
            setOpenDelete(false);
            setDeleteStudent(null);

            const nextTotal = total - 1;
            const nextTotalPages = Math.max(1, Math.ceil(nextTotal / limit));

            if (page > nextTotalPages) {
                setPage(nextTotalPages);
            } else {
                await fetchStudents();
            }
        } catch (err) {
            const message =
                err?.response?.data?.message || 'Xóa sinh viên thất bại.';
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
                        <h2>Quản lý sinh viên</h2>
                    </div>

                    <div className="page-card__actions">
                        <button
                            className="secondary-btn"
                            onClick={fetchStudents}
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
                        {success && (
                            <div className="message message--success">{success}</div>
                        )}
                    </div>
                )}

                <div className="table-topbar">
                    <span>Tổng số: {total}</span>
                    <span>{limit} / page</span>
                </div>

                {loading ? (
                    <Loading text="Đang tải danh sách sinh viên..." />
                ) : (
                    <div className="table-wrapper">
                        <table className="student-table">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Họ tên</th>
                                    <th>Email</th>
                                    <th>Lớp hành chính</th>
                                    <th>Mã sinh viên</th>
                                    <th>Số điện thoại</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.length > 0 ? (
                                    students.map((student, index) => (
                                        <tr key={student.id || student._id}>
                                            <td>{(page - 1) * limit + index + 1}</td>
                                            <td>{student.fullName}</td>
                                            <td>{student.email}</td>
                                            <td>{student.department}</td>
                                            <td>{student.identityCode}</td>
                                            <td>{student.phoneNumber}</td>
                                            <td>
                                                <div className="action-group">
                                                    <button
                                                        className="table-btn table-btn--edit"
                                                        onClick={() => handleOpenEdit(student)}
                                                    >
                                                        Sửa
                                                    </button>
                                                    <button
                                                        className="table-btn table-btn--delete"
                                                        onClick={() => handleAskDelete(student)}
                                                    >
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="empty-row">
                                            Không có dữ liệu sinh viên.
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

            <StudentFormModal
                open={openForm}
                onClose={handleCloseForm}
                onSubmit={handleSubmitForm}
                loading={submitting}
                isEdit={isEdit}
                student={selectedStudent}
            />

            <ConfirmDialog
                open={openDelete}
                title="Xác nhận xóa"
                message={`Bạn có chắc muốn xóa sinh viên ${deleteStudent?.fullName || ''} không?`}
                onClose={() => setOpenDelete(false)}
                onConfirm={handleConfirmDelete}
                loading={submitting}
            />
        </div>
    );
}

export default StudentPage;