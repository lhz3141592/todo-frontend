import { Link } from 'react-router-dom';

function TodoList({ todos, isLoading, onDelete, onToggle }) {
    if (isLoading) return <div className="loader">로딩 중... ⏳</div>;

    return (
        <section className="todo-section">
            <div className="action-bar">
                <h2>오늘의 할 일 ({todos.length})</h2>
                <Link to="/add" className="add-btn">+ 새로운 할 일</Link>
            </div>

            {todos.length === 0 ? (
                <div className="empty-state">
                    <p>아직 등록된 할 일이 없습니다. 첫 문장을 작성해 보세요! ✨</p>
                </div>
            ) : (
                <ul className="todo-list">
                    {todos.map(todo => (
                        <li key={todo._id} className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
                            <div className="todo-content" onClick={() => onToggle(todo._id, todo.isCompleted)}>
                                <div className="checkbox"></div>
                                <div className="text-group">
                                    <h3 className="todo-title">{todo.title}</h3>
                                    {todo.description && <p className="todo-desc">{todo.description}</p>}
                                </div>
                            </div>
                            <button className="delete-btn" onClick={() => onDelete(todo._id)}>
                                <span className="icon">🗑️</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default TodoList;
