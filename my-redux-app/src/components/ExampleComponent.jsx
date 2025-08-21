import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from '../redux/slices/exampleSlice';

export default function ExampleComponent() {
    const value = useSelector((state) => state.example.value);
    const dispatch = useDispatch();

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>🔢 Лічильник: {value}</h2>
            <button onClick={() => dispatch(increment())}>➕ Збільшити</button>
            <button onClick={() => dispatch(decrement())}>➖ Зменшити</button>
            <button onClick={() => dispatch(reset())}>♻️ Скинути</button>
        </div>
    );
}