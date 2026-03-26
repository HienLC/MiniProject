import { useEffect, useMemo, useState } from 'react';
import ChapterFormModal from '../components/ChapterFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import {
    createChapterApi,
    deleteChapterApi,
    getChaptersApi,
    updateChapterApi,
} from '../services/chapterService';
import { getAllSubjectsApi } from '../services/subjectService';

function ChapterPage() {
    const [chapters, setChapters] = useState([]);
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
    const [selectedChapter, setSelectedChapter] = useState(null);

    const [openDelete, setOpenDelete] = useState(false);
    const [deleteChapter, setDeleteChapter] = useState(null);

    const totalPages = useMemo(() => {
        const pages = Math.ceil(total / limit);
        return pages > 0 ? pages : 1;
    }, [total, limit]);

    const fetchSubjects = async () => {
        try {
            const response = await getAllSubjectsApi();
            const subjectList = response?.data || response || [];
            setSubjects(Array.isArray(subjectList) ? subjectList : []);
        } catch {
            setSubjects([]);
        }
    };

    const fetchChapters = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await getChaptersApi(page, limit);
            setChapters(response?.data || []);
            setTotal(response?.total || 0);
        } catch (err) {
            const message =
                err?.response?.data?.message || 'Không tải được danh sách chương.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchChapters();
    }, [page]);

    useEffect(() => {
        fetchSubjects();
    }, []);

    const handleOpenAdd = () => {
        setSuccess('');
        setError('');
        setIsEdit(false);
        setSelectedChapter(null);
        setOpenForm(true);
    };

    const handleOpenEdit = (chapter) => {
        setSuccess('');
        setError('');
        setIsEdit(true);
        setSelectedChapter(chapter);
        setOpenForm(true);
    };

    const handleCloseForm = () => {
        setOpenForm(false);
        setSelectedChapter(null);
    };

    const handleSubmitForm = async (payload) => {
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            if (isEdit && selectedChapter?.id) {
                await updateChapterApi(selectedChapter.id, payload);
                setSuccess('Cập nhật chương thành công.');
            } else {
                await createChapterApi(payload);
                setSuccess('Thêm mới chương thành công.');
            }

            handleCloseForm();
            await fetchChapters();
        } catch (err) {
            const message = err?.response?.data?.message || 'Thao tác thất bại.';
            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleAskDelete = (chapter) => {
        setDeleteChapter(chapter);
        setOpenDelete(true);
    };

    const handleConfirmDelete = async () => {
        if (!deleteChapter?.id) return;

        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            await deleteChapterApi(deleteChapter.id);
            setSuccess('Xóa chương thành công.');
            setOpenDelete(false);
            setDeleteChapter(null);

            const nextTotal = total - 1;
            const nextTotalPages = Math.max(1, Math.ceil(nextTotal / limit));

            if (page > nextTotalPages) {
                setPage(nextTotalPages);
            } else {
                await fetchChapters();
            }
        } catch (err) {
            const message = err?.response?.data?.message || 'Xóa chương thất bại.';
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
                        <h2>Quản lý chương</h2>
                    </div>

                    <div className="page-card__actions">
                        <button
                            className="secondary-btn"
                            onClick={fetchChapters}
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
                    <Loading text="Đang tải danh sách chương..." />
                ) : (
                    <div className="table-wrapper">
                        <table className="student-table">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Tên chương</th>
                                    <th>Môn học</th>
                                    <th>Mã môn học</th>
                                    <th>Số chương</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {chapters.length > 0 ? (
                                    chapters.map((chapter, index) => (
                                        <tr key={chapter.id || chapter._id}>
                                            <td>{(page - 1) * limit + index + 1}</td>
                                            <td>{chapter.name}</td>
                                            <td>{chapter.subjectId?.name || ''}</td>
                                            <td>{chapter.subjectId?.subjectCode || ''}</td>
                                            <td>{chapter.chapterNumber}</td>
                                            <td>
                                                <div className="action-group">
                                                    <button
                                                        className="table-btn table-btn--edit"
                                                        onClick={() => handleOpenEdit(chapter)}
                                                    >
                                                        Sửa
                                                    </button>
                                                    <button
                                                        className="table-btn table-btn--delete"
                                                        onClick={() => handleAskDelete(chapter)}
                                                    >
                                                        Xóa
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="empty-row">
                                            Không có dữ liệu chương.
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

            <ChapterFormModal
                open={openForm}
                onClose={handleCloseForm}
                onSubmit={handleSubmitForm}
                loading={submitting}
                isEdit={isEdit}
                chapter={selectedChapter}
                subjects={subjects}
            />

            <ConfirmDialog
                open={openDelete}
                title="Xác nhận xóa"
                message={`Bạn có chắc muốn xóa chương ${deleteChapter?.name || ''} không?`}
                onClose={() => setOpenDelete(false)}
                onConfirm={handleConfirmDelete}
                loading={submitting}
            />
        </div>
    );
}

export default ChapterPage;