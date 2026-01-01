import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { themeMiddleware } from "./themeMiddleware";
const initialState = {show:false,activeStep:0};

const courseSlice = createSlice({
    name:'course',
    initialState,
    reducers:{
        toggle(state,action){
            state.show = action.payload.val;
            state.activeStep = 0;
        },
        setActive(state,action){
            console.log(action);
            
            state.activeStep = action.payload.index
        },
         increment(state){
            state.activeStep++;
        },
         decrement(state){
            state.activeStep--;
        }
    }
})
const initialShow= {showAddCertificate:false}
const certificateSlice = createSlice({
    name:'certificate',
    initialState:initialShow,
    reducers:{
         toggle(state,action){
            state.showAddCertificate = action.payload.val;
          
        }
    }
})
// ----------------- Sidebar Slice -----------------
interface ActiveItem {
  section: 'main' | 'management' | 'system';
  index: number | null;
  subIndex: number | null;
}

export interface SidebarState {
  activeItem: ActiveItem;
  expandedMenus: { [key: string]: boolean };
}

const sidebarInitialState: SidebarState = {
  activeItem: {
    section: 'main',
    index: null,
    subIndex: null,
  },
  expandedMenus: {},
};

const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState: sidebarInitialState,
  reducers: {
    /* ----------------------------
       Active item
    ----------------------------- */
    setActiveItem(state, action: PayloadAction<ActiveItem>) {
      state.activeItem = action.payload;
    },

    /* ----------------------------
       Menu expand / collapse
    ----------------------------- */
    toggleExpand(state, action: PayloadAction<string>) {
      const menu = action.payload;
      state.expandedMenus[menu] = !state.expandedMenus[menu];
    },

    // 🔥 Needed for URL → Redux sync
    expandMenu(state, action: PayloadAction<string>) {
      state.expandedMenus[action.payload] = true;
    },

    setExpandedMenus(
      state,
      action: PayloadAction<{ [key: string]: boolean }>
    ) {
      state.expandedMenus = action.payload;
    },
  },
});

type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
}

const themeInitialState: ThemeState = {
  mode:
    typeof window !== 'undefined' &&
    localStorage.getItem('theme') === 'dark'
      ? 'dark'
      : 'light',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: themeInitialState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
  },
  
});
const store = configureStore({
    reducer:{course:courseSlice.reducer,
      certificate:certificateSlice.reducer,
      sidebar: sidebarSlice.reducer,
      theme: themeSlice.reducer, // ✅ added
},
 middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(themeMiddleware),
})
export const courseAction  = courseSlice.actions
export const certificateAction = certificateSlice.actions
export const sidebarAction = sidebarSlice.actions;
export const themeAction = themeSlice.actions;
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store;