import { Link } from 'react-router-dom'
import { useCartStore } from '../stores/cartStore'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)

function CartPage() {
  const items = useCartStore((state) => state.items)
  const updateQty = useCartStore((state) => state.updateQty)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const clearCart = useCartStore((state) => state.clearCart)
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#15151b]">
      <header className="border-b border-[#e9e7e1] bg-white">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-4 sm:px-6 lg:px-7">
          <Link
            to="/"
            aria-label="MÙA - Trang chủ"
            className="text-[26px] font-extrabold tracking-[-0.03em] text-[#15151b]"
          >
            MÙA<span className="ml-0.5 text-[#ff4438]">.</span>
          </Link>
          <Link
            to="/"
            className="text-sm font-semibold text-[#45454f] transition hover:text-[#ff4438]"
          >
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#6f6f79]">MÙA.</p>
            <h1 className="mt-1 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Giỏ hàng
            </h1>
            <p aria-live="polite" className="mt-2 text-sm text-[#6f6f79]">
              {itemCount} sản phẩm
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-[#6f6f79] underline underline-offset-4 transition hover:text-[#ff4438] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4438]"
            >
              Xóa toàn bộ
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <section className="rounded-2xl border border-dashed border-[#d9d6cd] bg-white px-6 py-12 text-center">
            <h2 className="text-xl font-bold">Giỏ hàng đang trống</h2>
            <p className="mt-2 text-sm text-[#6f6f79]">
              Hãy chọn sản phẩm bạn yêu thích để bắt đầu.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#15151b] px-6 text-sm font-semibold text-white transition hover:bg-[#ff4438] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4438]"
            >
              Khám phá sản phẩm
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section aria-label="Sản phẩm trong giỏ">
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 rounded-2xl bg-white p-4 shadow-[0_2px_8px_rgba(21,21,27,0.04)] sm:grid-cols-[100px_minmax(0,1fr)_auto]"
                  >
                    <img
                      src={item.thumbnail}
                      alt=""
                      className="size-20 rounded-xl bg-[#f7f5f0] object-cover sm:size-24"
                    />
                    <div className="min-w-0">
                      <h2 className="line-clamp-2 font-semibold">{item.title}</h2>
                      <p className="mt-1 text-sm text-[#6f6f79]">
                        {formatPrice(item.price)} / sản phẩm
                      </p>
                      <div className="mt-3 inline-flex h-9 items-center rounded-full border border-[#e9e7e1]">
                        <button
                          type="button"
                          aria-label={`Giảm số lượng ${item.title}`}
                          onClick={() =>
                            updateQty(item.id, Math.max(1, item.quantity - 1))
                          }
                          className="grid size-9 place-items-center rounded-l-full text-lg transition hover:bg-[#f7f5f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4438]"
                        >
                          −
                        </button>
                        <span
                          aria-label={`Số lượng ${item.title}`}
                          className="min-w-8 text-center text-sm font-semibold"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Tăng số lượng ${item.title}`}
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="grid size-9 place-items-center rounded-r-full text-lg transition hover:bg-[#f7f5f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4438]"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="ml-3 text-xs font-semibold text-[#6f6f79] underline underline-offset-4 transition hover:text-[#ff4438] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4438]"
                      >
                        Xóa
                      </button>
                    </div>
                    <p className="col-start-2 text-right text-sm font-bold sm:col-start-3 sm:row-start-1 sm:self-center">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <aside
              aria-label="Tóm tắt đơn hàng"
              className="rounded-2xl bg-white p-5 shadow-[0_2px_8px_rgba(21,21,27,0.04)] sm:p-6"
            >
              <h2 className="text-lg font-bold">Tóm tắt đơn hàng</h2>
              <dl className="mt-5 flex flex-col gap-3 text-sm">
                <div className="flex justify-between gap-4 text-[#6f6f79]">
                  <dt>Tạm tính ({itemCount} sản phẩm)</dt>
                  <dd className="font-semibold text-[#15151b]">
                    {formatPrice(cartTotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 text-[#6f6f79]">
                  <dt>Vận chuyển</dt>
                  <dd>Được tính khi thanh toán</dd>
                </div>
              </dl>
              <div className="my-5 border-t border-[#e9e7e1]" />
              <div className="flex justify-between gap-4">
                <span className="font-bold">Tổng cộng</span>
                <span className="text-lg font-bold">{formatPrice(cartTotal)}</span>
              </div>
              <button
                type="button"
                onClick={() => window.alert('Thanh toán sẽ được triển khai sau.')}
                className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#ff4438] px-6 text-sm font-bold text-white transition hover:bg-[#e8352a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4438]"
              >
                Thanh toán
              </button>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}

export default CartPage
