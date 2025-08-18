import { pathnames } from "@/lib/pathname";
import {
    SquareChartGantt,
    CircleUserRound,
    Wallet,
    BanknoteArrowUp,
    History,
    Phone,
    Mail,
    BookDashed,
    ScrollText,
    SquarePlus,
    List,
    UserRound,
    PiggyBank,
} from "lucide-react";

const menu = [
    {
        id: 1,
        label: "Tổng quan",
        path: pathnames.users.layout + pathnames.users.general,
        icon: <SquareChartGantt size={16} />,
        hasSub: false,
    },
    {
        id: 2,
        label: "Cá nhân",
        icon: <UserRound size={16} />,
        path: pathnames.users.layout + pathnames.users.personal,
        hasSub: true,
        subs: [
            {
                id: 1,
                label: "Thông tin cá nhân",
                path: pathnames.users.layout + pathnames.users.personal,
                icon: <CircleUserRound size={16} />,
            },
            {
                id: 2,
                label: "Cập nhật số điện thoại",
                path: pathnames.users.layout + pathnames.users.updatePhone,
                icon: <Phone size={16} />,
            },
            {
                id: 3,
                label: "Cập nhật email",
                path: pathnames.users.layout + pathnames.users.updateEmail,
                icon: <Mail size={16} />,
            },
        ],
    },
    {
        id: 3,
        label: "Quản lý bài đăng",
        icon: <ScrollText size={16} />,
        path: pathnames.users.layout + pathnames.users.managePost,
        hasSub: true,
        subs: [
            {
                id: 1,
                label: "Danh sách bài đăng",
                path: pathnames.users.layout + pathnames.users.managePost,
                icon: <List size={16} />,
            },
            {
                id: 2,
                label: "Tạo bài đăng",
                path: pathnames.users.layout + pathnames.users.createPost,
                icon: <SquarePlus size={16} />,
            },
            {
                id: 3,
                label: "Tin nháp",
                path: pathnames.users.layout + pathnames.users.manageDraft,
                icon: <BookDashed size={16} />,
            },
        ],
    },
    {
        id: 4,
        label: "Quản lý tài chính",
        icon: <Wallet size={16} />,
        path: pathnames.users.layout + pathnames.users.manageBalance,
        hasSub: true,
        subs: [
            {
                id: 1,
                label: "Số dư tài khoản",
                path: pathnames.users.layout + pathnames.users.manageBalance,
                icon: <PiggyBank size={16} />,
            },
            {
                id: 2,
                label: "Nạp tiền",
                path: pathnames.users.layout + pathnames.users.deposit,
                icon: <BanknoteArrowUp size={16} />,
            },
            {
                id: 3,
                label: "Lịch sử giao dịch",
                path: pathnames.users.layout + pathnames.users.paymentHistory,
                icon: <History size={16} />,
            },
        ],
    },
];

export default menu;
