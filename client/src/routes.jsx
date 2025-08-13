import App from "@/App";
import { pathnames } from "@/lib/pathname";
import { HomePage, News, PublicLayout, RentProperty, SellProperty } from "@/pages/public";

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
            }
        ]
    }
]

export default routes;