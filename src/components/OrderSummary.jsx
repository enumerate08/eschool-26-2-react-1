
export default function OrderSummary({ count, total, formalize, reset }) {
    return (
        <div>
            <p>Кол-во книг: {count}</p>
            <p>Итого: {total} руб.</p>
            <button onClick={formalize} disabled={count === 0}>оформить заказ</button>
            <button onClick={reset}>сброс</button>
        </div>
    );
}