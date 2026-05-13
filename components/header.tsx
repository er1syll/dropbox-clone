"use client";
import type { ReactNode } from "react";
import { useState, useRef } from "react";
import Link from "next/link";

const menuData = [
  {
    title: "Рабочая группа",
    items: ["Продажи", "Маркетинг", "Кадры", "IT", "Реклама"],
  },
  {
    title: "Примеры использования",
    items: [
      "Облачное хранилище",
      "Отправка больших файлов",
      "Видеообзор",
      "Подписание документов",
      "Доступ к файлам",
    ],
  },
  {
    title: "Отрасли",
    items: [
      "Строительство",
      "Технологии",
      "Производство",
      "СМИ",
      "Профессиональные услуги",
      "Образование",
    ],
  },
];

const products = [
  {
    name: "Dropbox",
    description: "Храните файлы, делитесь ими и работайте с разных устройств",
    icon: (
      <svg viewBox="0 0 24 22" fill="none" width="20" height="20">
        <path d="M6 0L0 3.818L6 7.636L12 3.818L6 0Z" fill="#0061FF" />
        <path d="M18 0L12 3.818L18 7.636L24 3.818L18 0Z" fill="#0061FF" />
        <path
          d="M0 11.455L6 15.273L12 11.455L6 7.636L0 11.455Z"
          fill="#0061FF"
        />
        <path
          d="M12 11.455L18 15.273L24 11.455L18 7.636L12 11.455Z"
          fill="#0061FF"
        />
        <path
          d="M6 16.636L12 20.455L18 16.636L12 12.818L6 16.636Z"
          fill="#0061FF"
        />
      </svg>
    ),
  },
  {
    name: "Dash",
    description: "Поиск, организация и защита содержимого компании",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <circle cx="11" cy="11" r="8" stroke="#0061FF" strokeWidth="2" />
        <path
          d="M21 21l-4.35-4.35"
          stroke="#0061FF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Replay",
    description: "Более быстрое рассмотрение и утверждение видео",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <polygon points="5 3 19 12 5 21 5 3" fill="#0061FF" />
      </svg>
    ),
  },
  {
    name: "DocSend",
    description: "Безопасно отправляйте документы и отслеживайте события",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <circle cx="12" cy="12" r="10" stroke="#0061FF" strokeWidth="2" />
        <path
          d="M8 12h8M12 8v8"
          stroke="#0061FF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Sign",
    description: "Запрашивайте и добавляйте подписи для документов",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <path
          d="M12 20h9"
          stroke="#0061FF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
          stroke="#0061FF"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    name: "Ранний доступ",
    description: "Предварительный просмотр новых продуктов",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <path
          d="M5 12h14M12 5l7 7-7 7"
          stroke="#0061FF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

type Product = {
  name: string;
  description: string;
  icon: ReactNode;
};

type MenuSection = {
  title: string;
  items: string[];
};

type OpenMenu = "products" | "solutions" | null;

function ProductLink({ product }: { product: Product }) {
  return (
    <Link
      href="#"
      className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
    >
      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
        {product.icon}
      </div>
      <div>
        <p className="text-base font-bold text-gray-900">{product.name}</p>
        <p className="text-sm text-gray-400 mt-1 leading-snug">
          {product.description}
        </p>
      </div>
    </Link>
  );
}
function MenuSectionColumn({ section }: { section: MenuSection }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-gray-900 mb-4">{section.title}</h3>
      <ul className="space-y-3">
        {section.items.map((item) => (
          <li key={item}>
            <Link
              href="#"
              className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (menu: OpenMenu) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 100);
  };

  const productsOpen = openMenu === "products";
  const solutionsOpen = openMenu === "solutions";

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-900 bg-white">
      {" "}
      <div className="flex items-center gap-2">
        {" "}
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {" "}
          <rect width="32" height="32" rx="6" fill="#0061FF" />{" "}
          <path d="M10 8L16 12L10 16L4 12L10 8Z" fill="white" />{" "}
          <path d="M22 8L28 12L22 16L16 12L22 8Z" fill="white" />{" "}
          <path d="M4 18L10 14L16 18L10 22L4 18Z" fill="white" />{" "}
          <path d="M28 18L22 14L16 18L22 22L28 18Z" fill="white" />{" "}
          <path
            d="M10 23.5L16 19.5L22 23.5L16 27.5L10 23.5Z"
            fill="white"
          />{" "}
        </svg>{" "}
        <span className="font-bold text-lg text-gray-900">Dropbox</span>{" "}
        <nav className="flex items-center gap-6 px-6 py-4 border-b  relative border-white bg-white">
          {/* Products trigger */}
          <div
            onMouseEnter={() => handleMouseEnter("products")}
            onMouseLeave={handleMouseLeave}
            className="relative"
          >
            <button
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                productsOpen ? "text-blue-600" : "text-black"
              }`}
            >
              Продукты
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-colors ${
                  productsOpen ? "text-blue-600" : "text-gray-400"
                }`}
              >
                <path
                  d="M6 9l6 6 6-6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* THE DROPDOWN PANEL */}
            {/* MEGAMENU - full width */}
            <div
              className={`
    fixed left-0 right-0 top-[65px] bg-white
    border-b border-gray-100 shadow-xl
    px-20 py-10 z-50
    grid grid-cols-2 gap-4
    transition-all duration-200
    ${
      productsOpen
        ? "opacity-100 pointer-events-auto translate-y-0"
        : "opacity-0 pointer-events-none -translate-y-2"
    }
  `}
            >
              {products.map((product) => (
                <ProductLink key={product.name} product={product} />
              ))}
            </div>
          </div>
          {/* Solutions trigger */}
          <div
            onMouseEnter={() => handleMouseEnter("solutions")}
            onMouseLeave={handleMouseLeave}
            className="relative"
          >
            <button
              className={`flex items-center gap-1 text-sm font-medium text-black transition-colors ${solutionsOpen ? "text-blue-600" : "text-black"}`}
            >
              Решения
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-colors ${solutionsOpen ? "text-blue-600" : "text-gray-400"}`}
              >
                <path
                  d="M6 9l6 6 6-6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* THE DROPDOWN PANEL */}
            {/* MEGAMENU - full width */}
            <div
              className={`
    fixed left-0 right-0 top-[65px] bg-white
    border-b border-gray-100 shadow-xl
    px-20 py-10 z-50
    grid grid-cols-3 gap-8
    transition-all duration-200
    ${
      solutionsOpen
        ? "opacity-100 pointer-events-auto translate-y-0"
        : "opacity-0 pointer-events-none -translate-y-2"
    }
  `}
            >
              {menuData.map((section) => (
                <MenuSectionColumn key={section.title} section={section} />
              ))}
            </div>
          </div>
        </nav>
        <p className=" hover:text-blue-500 transition-colors duration-200 text-gray-900 cursor-pointer">
          Enterprice
        </p>
        <p className=" hover:text-blue-500 transition-colors duration-200 text-gray-900 cursor-pointer">
          Тарифы
        </p>
      </div>
      <div className="flex items-center gap-6 text-sm text-gray-900">
        {" "}
        <button>🌐</button>{" "}
        <a href="#" className="text-gray-900">
          {" "}
          Зарегистрироваться{" "}
        </a>{" "}
        <a href="#" className="text-gray-900">
          {" "}
          Войти{" "}
        </a>{" "}
        <button className="text-gray-900 text-xl">☰</button>{" "}
      </div>{" "}
    </header>
  );
}
