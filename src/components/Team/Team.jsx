import React from 'react';
import Title from '../../ui/Title';
import { users } from '../../contants';
import Member from './Member';

const Team = () => {
  return (
    <div className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow-sm flex-1 flex flex-col gap-4">
      <Title>Team</Title>
      <div className="flex flex-col gap-3">
        {users.map((user, index) => (
          <Member key={index} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Team;
