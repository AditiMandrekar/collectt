
// Mock Firebase implementation for testing without real Firebase setup
export const auth = {
  currentUser: null,
  onAuthStateChanged: () => {},
};

export const db = {
  collection: () => ({
    doc: () => ({
      set: () => Promise.resolve(),
      get: () => Promise.resolve({ exists: false, data: () => ({}) }),
    }),
  }),
};

export default {};
