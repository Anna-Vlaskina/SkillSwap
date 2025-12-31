
import BookIcon from '../../assets/icons/book.svg';
import AddIcon from '../../assets/icons/add.svg';
import ArrowLeft from '../../assets/icons/arrow-left.svg';
import ArrowSquareLeft from '../../assets/icons/arrow-square-left.svg';
import ArrowSquareRight from '../../assets/icons/arrow-square-right.svg';
import Briefcase from '../../assets/icons/briefcase.svg';
import Calendar from '../../assets/icons/calendar.svg';
import CheckboxDone from '../../assets/icons/checkbox-done.svg';
import CheckboxEmpty from '../../assets/icons/checkbox-empty.svg';
import CheckboxRemove from '../../assets/icons/checkbox-remove.svg';
import ChevronDown from '../../assets/icons/chevron-down.svg';
import ChevronRight from '../../assets/icons/chevron-right.svg';
import ChevronUp from '../../assets/icons/chevron-up.svg';
import Clock from '../../assets/icons/clock.svg';
import Count from '../../assets/icons/count.svg';
import Cross from '../../assets/icons/cross.svg';
import Done from '../../assets/icons/Done.svg';
import Edit from '../../assets/icons/edit.svg';
import EyeSlash from '../../assets/icons/eye-slash.svg';
import Eye from '../../assets/icons/eye.svg';
import FilterSquare from '../../assets/icons/filter-square.svg';
import GalleryAdd from '../../assets/icons/gallery-add.svg';
import GalleryEdit from '../../assets/icons/gallery-edit.svg';
import Global from '../../assets/icons/global.svg';
import Home from '../../assets/icons/home.svg';
import Idea from '../../assets/icons/idea.svg';
import Lifestyle from '../../assets/icons/lifestyle.svg';
import LikeFill from '../../assets/icons/like-fill.svg';
import Like from '../../assets/icons/like.svg';
import Logout from '../../assets/icons/logout.svg';
import MessageText from '../../assets/icons/message-text.svg';
import Moon from '../../assets/icons/moon.svg';
import MoreSquare from '../../assets/icons/more-square.svg';
import Notification from '../../assets/icons/notification.svg';
import Palette from '../../assets/icons/palette.svg';
import PlusCircle from '../../assets/icons/plus-circle.svg';
import RadiobuttonActive from '../../assets/icons/radiobutton-active.svg';
import RadiobuttonEmpty from '../../assets/icons/radiobutton-empty.svg';
import Request from '../../assets/icons/request.svg';
import ScrollUp from '../../assets/icons/scroll-up.svg';
import Scroll from '../../assets/icons/scroll.svg';
import Search from '../../assets/icons/search.svg';
import Share from '../../assets/icons/share.svg';
import Sort from '../../assets/icons/sort.svg';
import Sun from '../../assets/icons/sun.svg';
import UserCircle from '../../assets/icons/user-circle.svg';
import User from '../../assets/icons/user.svg';
import GoogleIcon from '../../assets/icons/google.svg';
import AppleIcon from '../../assets/icons/apple.svg';

export const iconComponents = {
    'book': BookIcon,
    'add': AddIcon,
    'arrow-left': ArrowLeft,
    'arrow-square-left': ArrowSquareLeft,
    'arrow-square-right': ArrowSquareRight,
    'briefcase': Briefcase,
    'calendar': Calendar,
    'checkbox-done': CheckboxDone,
    'checkbox-empty': CheckboxEmpty,
    'checkbox-remove': CheckboxRemove,
    'chevron-down': ChevronDown,
    'chevron-right': ChevronRight,
    'chevron-up': ChevronUp,
    'clock': Clock,
    'count': Count,
    'cross': Cross,
    'Done': Done,
    'edit': Edit,
    'eye-slash': EyeSlash,
    'eye': Eye,
    'filter-square': FilterSquare,
    'gallery-add': GalleryAdd,
    'gallery-edit': GalleryEdit,
    'global': Global,
    'home': Home,
    'idea': Idea,
    'lifestyle': Lifestyle,
    'like-fill': LikeFill,
    'like': Like,
    'logout': Logout,
    'message-text': MessageText,
    'moon': Moon,
    'more-square': MoreSquare,
    'notification': Notification,
    'palette': Palette,
    'plus-circle': PlusCircle,
    'radiobutton-active': RadiobuttonActive,
    'radiobutton-empty': RadiobuttonEmpty,
    'request': Request,
    'scroll-up': ScrollUp,
    'scroll': Scroll,
    'search': Search,
    'share': Share,
    'sort': Sort,
    'sun': Sun,
    'user-circle': UserCircle,
    'user': User,
    'google': GoogleIcon,
    'apple': AppleIcon,
} as const;

export type IconName = keyof typeof iconComponents;
export { Icon } from './Icon';
export type { IconProps, IconSize } from './types'