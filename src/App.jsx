import React, { useEffect, useState } from 'react';
import { useLoginFormStore } from './zustand/useLoginFormStore';

function App() {
  const [user, setUser] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');
  const [status, setStatus] = useState('');
  const [id, setId] = useState('');
  const [updatedClicked, setUpdatedClicked] = useState(false);
  // const { userToken } = useLoginFormStore();

  const TOKEN =
    'e60cdf4f0eebecdf45b814ab98c75db4c4bc53558500a4569b21bc9ba0414df8';
  // const [modalBoxCall, setModalBoxCall] = useState(false);

  // console.log('user data list', ApiUserList);

  const userGetList = () => {
    fetch('https://gorest.co.in/public/v2/users')
      .then((response) => response.json())
      .then((data) => {
        console.log('api data', data);
        setUser(data);
      });
  };

  const userGetListWithToken = async (TOKEN) => {
    try {
      const response = await fetch('https://gorest.co.in/public/v2/users', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          Accept: 'application/json',
        },
      });
      const data = await response.json();
      console.log('api data', data);
      setUser(data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const createUserHandler = async () => {
    // console.log('Create User Button Clicked');
    try {
      const response = await fetch('https://gorest.co.in/public/v2/users', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name,
          gender: gender,
          email: email,
          status: status,
        }),
      });
      const data = await response.json();
      if (data.status === 'active') {
        setName('');
        setEmail('');
        setGender('');
        setStatus('');
      }
      console.log('User created:', data);
      // Optionally, refresh the user list after creating a new user
      userGetListWithToken(TOKEN, setUser);
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  const updatUserHandler = async (id, TOKEN, name, email, gender, status) => {
    // console.log('Update User Button Clicked', id);
    try {
      const response = await fetch(
        `https://gorest.co.in/public/v2/users/${id}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${TOKEN}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name,
            email: email,
            gender: gender,
            status: status,
          }),
        }
      );
      const data = await response.json();
      console.log('User updated:', data);
      setUpdatedClicked(false);
      if (data.status === 'active') {
        setName('');
        setEmail('');
        setGender('');
        setStatus('');
      }
      userGetListWithToken(TOKEN, setUser);
      // Update user logic here
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const deleteUserHandler = async (id) => {
    try {
      const response = await fetch(
        `https://gorest.co.in/public/v2/users/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${TOKEN}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      );
      // const data = await response.json();
      // console.log('User updated:', data);
      userGetListWithToken(TOKEN, setUser);
      // Update user logic here
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const updateUserHandlerFromUI = () => {
    setUpdatedClicked(true);
  };

  useEffect(() => {
    // userGetList(); //this function call it is no have token.
    userGetListWithToken(TOKEN, setUser);
  }, []);

  return (
    <div>
      {/* <p>{name}</p> */}
      {user?.map((item, index) => (
        <div
          key={index}
          style={{
            marginBottom: '20px',
            padding: '10px',
            border: '1px solid black',
          }}>
          {updatedClicked ? (
            <div
              style={{ zIndex: 7, position: 'absolute', top: 50, right: 20 }}>
              <input
                type='text'
                placeholder='name'
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type='text'
                placeholder='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type='text'
                placeholder='gender'
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              />
              <input
                type='text'
                placeholder='status'
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
              <button
                style={{
                  width: 100,
                  height: 50,
                  backgroundColor: 'orange',
                  border: '1px solid black',
                }}
                onClick={() =>
                  updatUserHandler(item.id, TOKEN, name, email, gender, status)
                }>
                Update User
              </button>
            </div>
          ) : (
            <>
              <p>{item.name}</p>
              <p>{item.email}</p>
              <p>{item.gender}</p>
              <p>{item.status}</p>
              <p>{item.id}</p>
              <button
                style={{
                  width: 100,
                  height: 50,
                  backgroundColor: 'orange',
                  border: '1px solid black',
                }}
                onClick={updateUserHandlerFromUI}>
                Edit User
              </button>
              <button
                style={{
                  width: 100,
                  height: 50,
                  backgroundColor: 'red',
                  border: '1px solid black',
                }}
                onClick={() => deleteUserHandler(item.id)}>
                Delete Button
              </button>
            </>
          )}
        </div>
      ))}
      {updatedClicked ? (
        <></>
      ) : (
        <>
          <input
            type='text'
            placeholder='name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type='text'
            placeholder='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type='text'
            placeholder='gender'
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />
          <input
            type='text'
            placeholder='status'
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
          <button
            style={{
              width: 100,
              height: 50,
              backgroundColor: 'green',
              border: '1px solid black',
            }}
            onClick={createUserHandler}>
            Create User
          </button>
        </>
      )}

      {/* {ApiUserList} */}
    </div>
  );
}

export default App;
