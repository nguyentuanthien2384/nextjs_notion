import { create } from "zustand";
type CoverImageStore = {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
    url?: string;
    onReplace: (url: string) => void;
}
export const useCoverImage = create<CoverImageStore>((set) => ({
    isOpen: false,
    onOpen() {
        set({ isOpen: true, url: undefined })
    },
    onClose() {
        set({ isOpen: false, url: undefined })
    },
    onReplace(url) {
        set({
            isOpen: true, url
        })
    },
}))