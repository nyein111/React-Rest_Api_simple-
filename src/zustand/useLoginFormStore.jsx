import { create } from 'zustand';

export const useLoginFormStore = create((set) => ({
  userName: [],
  setUserName: (userName) => set({ userName }),

  emplyoee: 'Kyaw Kyaw',
  setEmployee: (emplyoee) => set({ emplyoee }),

  userToken: 'e60cdf4f0eebecdf45b814ab98c75db4c4bc53558500a4569b21bc9ba0414df8',
  setUserToken: (userToken) => set({ userToken })
}));

export const useLoginFormStoreList = create((set) => ({
  userNameList: [],
  setUserNameList: (userNameList) => set({ userNameList })
}));

// export const TOKEN =
//   'e60cdf4f0eebecdf45b814ab98c75db4c4bc53558500a4569b21bc9ba0414df8';

// curl -i -H "Accept:application/json" -H "Content-Type:application/json" -H "Authorization: Bearer e60cdf4f0eebecdf45b814ab98c75db4c4bc53558500a4569b21bc9ba0414df8" -XPOST "https://gorest.co.in/public/v2/users" -d '{"name":"Tenali Ramakrishna", "gender":"male", "email":"tenali.ramakrishna@15ce.com", "status":"active"}'

// curl -i -H "Accept:application/json" -H "Content-Type:application/json" -H "Authorization: Bearer e60cdf4f0eebecdf45b814ab98c75db4c4bc53558500a4569b21bc9ba0414df8" -XPATCH "https://gorest.co.in/public/v2/users/7595062" -d '{"name":"Allasani Peddana", "email":"allasani.peddana@15ce.com", "status":"active"}'
