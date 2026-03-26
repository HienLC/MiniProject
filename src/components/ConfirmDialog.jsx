function ConfirmDialog({ open, title, message, onClose, onConfirm, loading }) {
    if (!open) return null;

    return (
        <div className="modal-overlay">
            <div className="confirm-card">
                <h3>{title}</h3>
                <p>{message}</p>

                <div className="modal-actions">
                    <button className="secondary-btn" onClick={onClose}>
                        Hủy
                    </button>
                    <button className="danger-btn" onClick={onConfirm} disabled={loading}>
                        {loading ? 'Đang xóa...' : 'Xóa'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;