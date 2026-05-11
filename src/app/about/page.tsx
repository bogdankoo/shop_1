export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">О нас</h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Мы создаём современный интернет-магазин, который делает покупки
            простыми, быстрыми и приятными для каждого клиента в Украине.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Наша миссия
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Мы стремимся сделать онлайн-шопинг максимально удобным. Отбираем
              только качественные товары, обеспечиваем быструю доставку и
              честный сервис без лишней сложности.
            </p>
          </div>

          <div className="bg-gray-100 rounded-2xl p-8">
            <p className="text-gray-700 italic">
              “Хороший сервис — это когда клиент не замечает сложностей, а
              просто получает результат.”
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900">10k+</h3>
            <p className="text-gray-600 text-sm">Клиентов</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900">500+</h3>
            <p className="text-gray-600 text-sm">Товаров</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900">24/7</h3>
            <p className="text-gray-600 text-sm">Поддержка</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900">2 дня</h3>
            <p className="text-gray-600 text-sm">Доставка</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-10 text-center text-gray-900">
            Наши принципы
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Качество</h3>
              <p className="text-gray-600 text-sm">
                Мы проверяем каждый товар перед тем, как он попадает к клиенту.
              </p>
            </div>

            <div className="p-6 border rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Честность</h3>
              <p className="text-gray-600 text-sm">
                Прозрачные цены, реальные описания и никаких скрытых условий.
              </p>
            </div>

            <div className="p-6 border rounded-xl hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Скорость</h3>
              <p className="text-gray-600 text-sm">
                Быстрая обработка заказов и доставка по всей Украине.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Начните покупки уже сейчас
          </h2>
          <p className="text-gray-300 mb-6">
            Присоединяйтесь к тысячам довольных клиентов
          </p>
          <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
            Перейти в каталог
          </button>
        </div>
      </section>
    </main>
  );
}
