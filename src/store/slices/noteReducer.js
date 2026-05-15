import { createSlice } from "@reduxjs/toolkit";

export const noteSlice = createSlice({
  name: "noteSlice",

  // get data from localStorage if it found
  initialState: localStorage.getItem("notes")
    ? JSON.parse(localStorage.getItem("notes"))
    : {
        list: [],
        categories: [
          "traveling",
          "personal",
          "living",
          "home",
          "work",
          "sports",
          "foods",
          "education",
        ],
        filter: "all",
        searchQuery: "",
      },
  reducers: {
    addNote: (state, action) => {
      state.list.push(action.payload);
    },

    deleteNote: (state, action) => {
      const deletedItem = state.list.find((el) => el.id === action.payload);
      if (deletedItem) {
        deletedItem.deleted = true;
      }
    },

    restoreNote: (state, action) => {
      const restoredItem = state.list.find((el) => el.id === action.payload);
      if (restoredItem) {
        restoredItem.deleted = false;
      }
    },

    permanentDeleteNote: (state, action) => {
      const deletedNote = state.list.find((el) => el.id === action.payload);
      if (deletedNote) {
        state.list = state.list.filter((note) => note.id !== action.payload);
      }
    },

    editNote: (state, action) => {
      const { id, newValue, newCategory } = action.payload;
      const note = state.list.find((note) => note.id === id);
      if (note) {
        note.text = newValue;
        note.cat = newCategory;
        note.modifiedAt = new Date().getTime();
      }
    },

    deleteAllNotes: (state) => {
      state.list.map((note) => {
        return (note.deleted = true);
      });
    },

    clearNotes: (state) => {
      return (state = {
        list: [...state.list.filter((note) => !note.deleted)],
        categories: [...state.categories],
        filter: "all",
        searchQuery: "",
      });
    },

    addcategory: (state, action) => {
      const foundCat = state.categories.find((el) => el === action.payload);
      if (!foundCat) {
        state.categories.push(action.payload);
      } else {
        window.alert("this category is exist already");
      }
    },

    deleteCategory: (state, action) => {
      const deletedCategory = state.categories.find(
        (category) => category === action.payload
      );
      if (deletedCategory) {
        state.categories = state.categories.filter(
          (category) => category !== deletedCategory
        );
      }
      state.list = state.list.filter((note) => note.cat !== deletedCategory);
      state.filter = "all";
    },

    filterNotes: (state, action) => {
      state.filter = action.payload;
    },

    search: (state, action) => {
      state.searchQuery = action.payload;
    },

    pinnedNote: (state, action) => {
      const note = state.list.find((note) => note.id === action.payload);
      if (note) {
        note.pinned = !note.pinned;
      }
    },
  },
});

export const {
  addNote,
  deleteNote,
  restoreNote,
  permanentDeleteNote,
  editNote,
  deleteAllNotes,
  clearNotes,
  addcategory,
  deleteCategory,
  filterNotes,
  search,
  pinnedNote,
} = noteSlice.actions;
export default noteSlice.reducer;
