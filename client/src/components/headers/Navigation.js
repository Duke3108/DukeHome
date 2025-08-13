import { postRentTypes, postSellTypes } from "@/lib/constant";
import { pathnames } from "@/lib/pathname";


const navigation = [
    {
        id: 1,
        name: "Nhà đất bán",
        pathname: pathnames.publics.sellProperty,
        hasSub: true,
        subs: postSellTypes
    },
    {
        id: 2,
        name: "Nhà đất cho thuê",
        pathname: pathnames.publics.rentProperty,
        hasSub: true,
        subs: postRentTypes
    },
    {
        id: 3,
        name: "Tin tức",
        pathname: pathnames.publics.news,
        hasSub: false
    }
]

export default navigation;