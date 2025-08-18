import App from "@/App";
import { pathnames } from "@/lib/pathname";
import { HomePage, News, PublicLayout, RentProperty, SellProperty } from "@/pages/public";
import { BalanceInfo, CreatePost, Deposit, General, ManagePost, ManagePostDraft, Personal, UserLayout } from "@/pages/user";

const routes = [
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: pathnames.publics.layout,
                element: <PublicLayout />,
                children: [
                    {
                        path: pathnames.publics.home,
                        element: <HomePage />
                    },
                    {
                        path: pathnames.publics.news,
                        element: <News />
                    },
                    {
                        path: pathnames.publics.rentProperty,
                        element: <RentProperty />
                    },
                    {
                        path: pathnames.publics.sellProperty,
                        element: <SellProperty />
                    }
                ]
            },
            {
                path: pathnames.users.layout,
                element: <UserLayout />,
                children: [
                    {
                        path: pathnames.users.personal,
                        element: <Personal />
                    },
                    {
                        path: pathnames.users.general,
                        element: <General />
                    },
                    {
                        path: pathnames.users.managePost,
                        element: <ManagePost />
                    },
                    {
                        path: pathnames.users.manageDraft,
                        element: <ManagePostDraft />
                    },
                    {
                        path: pathnames.users.createPost,
                        element: <CreatePost />
                    },
                    {
                        path: pathnames.users.deposit,
                        element: <Deposit />
                    },
                    {
                        path: pathnames.users.manageBalance,
                        element: <BalanceInfo />
                    }
                ]
            }
        ]
    }
]

export default routes;