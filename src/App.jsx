import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import './App.css';

function App() {
    const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const API_URL = import.meta.env.VITE_API_BASE_URL;

    // 1. 초기 데이터 가져오기
    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(API_URL);
            const data = await response.json();
            setTodos(data);
        } catch (error) {
            console.error('Error fetching todos:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // 2. 삭제 처리
    const handleDelete = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            setTodos(todos.filter(todo => todo._id !== id));
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    };

    // 3. 완료 상태 토글
    const handleToggle = async (id, isCompleted) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isCompleted: !isCompleted })
            });
            const updatedTodo = await response.json();
            setTodos(todos.map(todo => todo._id === id ? updatedTodo : todo));
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    };

    return (
        <Router>
            <div className="container">
                <header>
                    <h1 className="logo-text">Premium ToDo</h1>
                    <p className="subtitle">여러분의 생산성을 극대화하세요 🚀</p>
                </header>

                <main>
                    <Routes>
                        <Route path="/" element={
                            <TodoList 
                                todos={todos} 
                                isLoading={isLoading} 
                                onDelete={handleDelete} 
                                onToggle={handleToggle} 
                            />
                        } />
                        <Route path="/add" element={
                            <AddTodo onAdd={fetchTodos} />
                        } />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
