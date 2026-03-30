import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyInfoApi, loginApi } from '../services/authService';
import { getToken, saveToken, saveUser } from '../utils/storage';

function LoginPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (getToken()) {
            navigate('/students', { replace: true });
        }
    }, [navigate]);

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
        setLoading(true);

        try {
            const loginResponse = await loginApi(formData);

            const token =
                loginResponse?.data?.token ||
                loginResponse?.token ||
                loginResponse?.accessToken ||
                loginResponse?.data?.accessToken;

            if (!token) {
                throw new Error('Không lấy được token từ API đăng nhập.');
            }

            saveToken(token);

            try {
                const meResponse = await getMyInfoApi();
                const meData = meResponse?.data || meResponse;
                saveUser(meData);
            } catch (infoError) {
                saveUser({ email: formData.email });
            }

            navigate('/students', { replace: true });
        } catch (err) {
            const message =
                err?.response?.data?.message ||
                err?.message ||
                'Đăng nhập thất bại. Vui lòng kiểm tra lại tài khoản hoặc mật khẩu.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h1 className="login-card__title">Đăng nhập</h1>
                <p className="login-card__subtitle">Sử dụng tài khoản của bạn để truy cập hệ thống.</p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Nhập email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Mật khẩu</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Nhập mật khẩu"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && <div className="form-error">{error}</div>}

                    <button type="submit" className="login-btn" disabled={loading}>
                        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;