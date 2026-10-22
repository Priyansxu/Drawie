import { ArrowDownCircle, Eraser, Pencil, Redo, Undo } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { menuItemClick, actionItemClick } from "@/slices/menuSlice";
import { MENU_ITEMS } from "@/constants";

export default function Menu() {
  const activeMenuItem = useSelector((store) => store.menu.activeMenuItem);
  const dispatch = useDispatch();

  const handleClick = (menuItem) => {
    dispatch(menuItemClick(menuItem));
  };

  const handleActionItemClick = (actionItem) => {
    dispatch(actionItemClick(actionItem));
  };

  const btnClass = (isActive) =>
    `cursor-pointer flex justify-center items-center h-10 w-10 rounded-xl transition-all duration-200 ${
      isActive ? "bg-text2/90 text-[#0f0f14] shadow-lg scale-105" : "hover:bg-white/10 hover:scale-105 text-text1"
    }`;

  return (
    <nav
      className="absolute z-50 px-3 py-2.5 flex items-center gap-2 left-1/2 top-4 -translate-x-1/2 rounded-3xl border border-glassBorder bg-background1/70 backdrop-blur-2xl shadow-2xl"
      aria-label="Drawing tools"
    >
      <button
        className={btnClass(activeMenuItem === MENU_ITEMS.PENCIL)}
        onClick={() => handleClick(MENU_ITEMS.PENCIL)}
        aria-label="Pencil"
        title="Pencil"
      >
        <Pencil size={18} strokeWidth={2} />
      </button>

      <button
        className={btnClass(activeMenuItem === MENU_ITEMS.ERASER)}
        onClick={() => handleClick(MENU_ITEMS.ERASER)}
        aria-label="Eraser"
        title="Eraser"
      >
        <Eraser size={18} strokeWidth={2} />
      </button>

      <div className="w-px h-6 bg-white/10 mx-0.5" />

      <button
        className={btnClass(false)}
        onClick={() => handleActionItemClick(MENU_ITEMS.UNDO)}
        aria-label="Undo"
        title="Undo"
      >
        <Undo size={18} strokeWidth={2} />
      </button>

      <button
        className={btnClass(false)}
        onClick={() => handleActionItemClick(MENU_ITEMS.REDO)}
        aria-label="Redo"
        title="Redo"
      >
        <Redo size={18} strokeWidth={2} />
      </button>

      <button
        className={btnClass(false)}
        onClick={() => handleActionItemClick(MENU_ITEMS.DOWNLOAD)}
        aria-label="Download"
        title="Download"
      >
        <ArrowDownCircle size={18} strokeWidth={2} />
      </button>
    </nav>
  );
}
