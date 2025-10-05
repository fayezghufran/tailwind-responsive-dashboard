import React from 'react';

const LinkItem = ({ href, icon: Icon, text, badge }) => {
  return (
    <li>
      <a
        href={href}
        className='flex items-center p-2 text-gray-900 rounded-lg dark:text-white
        hover:bg-violet-50 dark:hover:bg-gray-700 transition-colors duration-300 group'
      >
        <Icon className="mr-3 text-xl text-violet-500 dark:text-yellow-300" />
        <span className='flex-1 me-3'>{text}</span>
        {badge && (
          <span
            className={`inline-flex items-center justify-center px-2 ms-3 text-sm font-medium rounded-full
            ${badge.color} ${badge.darkColor}`}
          >
            {badge.text}
          </span>
        )}
      </a>
    </li>
  );
};

export default LinkItem;
