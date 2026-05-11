export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-white text-xl font-bold mb-4">Shoply</h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Современный интернет-магазин с качественными товарами и быстрой
              доставкой по Украине.
            </p>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>

            <ul className="space-y-2 text-sm">
              <li>📞 +380 67 123 45 67</li>
              <li>📞 +380 50 987 65 43</li>
              <li>✉️ support@shoply.ua</li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-white font-semibold mb-4">Адрес</h3>

            <p className="text-sm leading-relaxed text-gray-400">
              Украина, Киев
              <br />
              ул. Крещатик, 10
              <br />
              Бизнес-центр “Central Plaza”
            </p>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-10 border-t border-gray-800 pt-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Shoply. Все права защищены.</span>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-white transition">
              Условия
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
