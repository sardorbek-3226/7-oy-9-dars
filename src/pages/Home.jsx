import React, { useState } from 'react';
import { useCollection } from '../hooks/useCollection';

const Home = () => {
  const { data: users } = useCollection("users");
  const [openUserId, setOpenUserId] = useState(null);

  const toggleUser = (id) => {
    setOpenUserId(prevId => (prevId === id ? null : id));
  };

  if (!users) {
    return (
      <h1 className='text-3xl text-center mt-10 font-semibold text-gray-600'>
        Loading...
      </h1>
    );
  }

  return (
    <div className='mt-12 px-6'>
      <h2 className='text-4xl font-extrabold text-center mb-12 text-yellow-700 drop-shadow-sm'>
        Online Users
      </h2>

      <div className='flex flex-wrap justify-center gap-10'>
        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => toggleUser(user.id)}
            className='bg-white shadow-xl rounded-2xl p-6 w-60 flex flex-col items-center space-y-4 cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-2xl border-t-4 border-yellow-300'
          >
            <div className={`relative`}>
              <div className={`w-28 h-28 rounded-full ring ring-offset-2 ring-blue-400 overflow-hidden`}>
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className='w-full h-full object-cover'
                />
              </div>
              <span
                className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white ${
                  user.online ? 'bg-green-500' : 'bg-gray-400'
                }`}
              ></span>
            </div>

            <p className='text-lg font-semibold text-gray-800'>
              {user.displayName}
            </p>

            {openUserId === user.id && (
              <p className='text-sm text-gray-500 text-center animate-fadeIn'>
                ID: {user.id}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
