import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AddTodo({ onAdd }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            setIsSubmitting(true);
            await fetch(import.meta.env.VITE_API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description })
            });
            onAdd(); // 목록 새로고침 알림
            navigate('/'); // 목록으로 이동
        } catch (error) {
            console.error('Error adding todo:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="form-section">
            <div className="action-bar">
                <h2>새 기록 서비스 🖋️</h2>
                <Link to="/" className="back-btn">돌아가기</Link>
            </div>

            <form onSubmit={handleSubmit} className="todo-form">
                <div className="input-field">
                    <label>제목</label>
                    <input 
                        type="text" 
                        placeholder="무엇을 해야 하나요?" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="input-field">
                    <label>상세 설명 (선택)</label>
                    <textarea 
                        placeholder="상세 내용을 적어주세요..." 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? '기록 중...' : '저장하기'}
                </button>
            </form>
        </section>
    );
}

export default AddTodo;
