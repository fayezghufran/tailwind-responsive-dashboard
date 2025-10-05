import React from 'react';
import Title from '../../ui/Title';
import { events } from '../../contants';
import Item from './Item';

const Event = () => {
  return (
    <div className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow-sm flex-1 flex flex-col gap-4">
      <Title>Event</Title>
      <div className="flex flex-col gap-3">
        {events.map((event, index) => (
          <Item key={index} event={event} />
        ))}
      </div>
    </div>
  );
};

export default Event;
