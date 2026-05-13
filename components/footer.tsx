const footerLinks = {
  Dropbox: [
    "Программа для компьютера",
    "Мобильное приложение",
    "Интеграция",
    "Функции",
    "Решения",
    "Безопасность",
    "Ранний доступ",
    "Шаблоны",
    "Бесплатные инструменты",
  ],
  Продукты: [
    "Plus",
    "Professional",
    "Business",
    "Enterprise",
    "Dash",
    "DocSend",
    "Dropbox Sign",
    "Reclaim.ai",
    "Тарифные планы",
    "Обновления продуктов",
  ],
  Функции: [
    "Отправка больших файлов",
    "Отправка длинных видео",
    "Облачное хранилище для фотографий",
    "Безопасная передача файлов",
    "Облачное резервное копирование",
    "Редактирование PDF-файлов",
    "Электронные подписи",
    "Конвертация в PDF",
  ],
  Поддержка: [
    "Справочный центр",
    "Связаться с нами",
    "Конфиденциальность и условия",
    "Политика использования файлов cookie",
    "Параметры CCPA и файлов cookie",
    "Принципы искусственного интеллекта",
    "Карта сайта",
    "Обучающие ресурсы",
  ],
  Материалы: [
    "Блог",
    "События",
    "Истории наших клиентов",
    "Библиотека ресурсов",
    "Разработчикам",
    "Форумы сообщества",
    "Пригласите друзей",
    "Партнёры-посредники",
    "Партнёры по интеграции",
    "Найти партнёра",
  ],
  Компания: [
    "О Dropbox",
    "Вакансии",
    "Для инвесторов",
    "Корпоративная ответственность",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black text-white px-16 py-16">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-16">
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category}>
            <h3 className="text-lg font-bold mb-4">{category}</h3>
            <ul className="space-y-3">
              {links.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 pt-8">
        {/* Social Icons */}
        <div className="flex gap-5">
          {/* X (Twitter) */}
          <a
            href="#"
            className="text-white hover:text-gray-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          {/* Facebook */}
          <a
            href="#"
            className="text-white hover:text-gray-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          {/* YouTube */}
          <a
            href="#"
            className="text-white hover:text-gray-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
