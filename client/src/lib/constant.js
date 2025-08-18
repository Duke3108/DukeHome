import slugify from "slugify";

export const postSellTypes = [
    "Căn hộ chung cư",
    "Nhà mặt phố",
    "Nhà riêng",
    "Biệt thự, liền kề",
    "Đất nền",
    "Trang trại",
    "Khu nghỉ dưỡng",
    "Nhà xưởng",
    "Kho, nhà kho",
    "Nhà trọ, phòng trọ",
].map((el) => ({ name: el, pathname: slugify(el) }))

export const postRentTypes = [
    "Căn hộ chung cư",
    "Nhà mặt phố",
    "Nhà riêng",
    "Biệt thự, liền kề",
    "Đất nền",
    "Trang trại",
    "Khu nghỉ dưỡng",
    "Nhà xưởng",
    "Kho, nhà kho",
    "Nhà trọ, phòng trọ",
].map((el) => ({ name: el, pathname: slugify(el) }))

export const banners = [
    "/jpg/banner-1.jpg",
    "/jpg/banner-2.jpg",
    "/jpg/banner-3.jpg",
    "/jpg/banner-4.jpg"
].map((el, idx) => ({ id: idx, imageUrl: el }))

export const provinceTops = [
    {
        id: 1,
        path: "/jpg/hanoi.jpg",
        label: "Hà Nội",
    },
    {
        id: 2,
        path: "/jpg/hcm.jpg",
        label: "Hồ Chí Minh",
    },
    {
        id: 3,
        path: "/jpg/danang.jpg",
        label: "Đà Nẵng",
    },
    {
        id: 4,
        path: "/jpg/binhduong.jpg",
        label: "Bình Dương",
    },
    {
        id: 5,
        path: "/jpg/dongnai.jpg",
        label: "Đồng Nai",
    },
    {
        id: 6,
        path: "/jpg/nhatrang.jpg",
        label: "Nha Trang",
    },
]

export const prices = [
    {
        id: -1,
        label: "Tất cả mức giá",
        value: "ALL"
    },
    {
        id: 1,
        label: "Dưới 500 triệu",
        value: JSON.stringify([0, 0.5 * Math.pow(10, 9)])
    },
    {
        id: 2,
        label: "Từ 500 triệu đến 1 tỷ",
        value: JSON.stringify([0.5 * Math.pow(10, 9), 1 * Math.pow(10, 9)])
    },
    {
        id: 3,
        label: "Từ 1 tỷ đến 2 tỷ",
        value: JSON.stringify([1 * Math.pow(10, 9), 2 * Math.pow(10, 9)])
    },
    {
        id: 4,
        label: "Từ 2 tỷ đến 3 tỷ",
        value: JSON.stringify([2 * Math.pow(10, 9), 3 * Math.pow(10, 9)])
    },
    {
        id: 5,
        label: "Từ 3 tỷ đến 5 tỷ",
        value: JSON.stringify([3 * Math.pow(10, 9), 5 * Math.pow(10, 9)])
    },
    {
        id: 6,
        label: "Từ 5 tỷ đến 10 tỷ",
        value: JSON.stringify([5 * Math.pow(10, 9), 10 * Math.pow(10, 9)])
    },
    {
        id: 7,
        label: "Trên 10 tỷ",
        value: JSON.stringify([10 * Math.pow(10, 9), Infinity])
    }
]

export const sizes = [
    {
        id: -1,
        label: "Tất cả diện tích",
        value: "ALL"
    },
    {
        id: 1,
        label: "Dưới 30 m²",
        value: JSON.stringify([0, 30])
    },
    {
        id: 2,
        label: "Từ 30 m² đến 50 m²",
        value: JSON.stringify([30, 50])
    },
    {
        id: 3,
        label: "Từ 50 m² đến 70 m²",
        value: JSON.stringify([50, 70])
    },
    {
        id: 4,
        label: "Từ 70 m² đến 100 m²",
        value: JSON.stringify([70, 100])
    },
    {
        id: 5,
        label: "Từ 100 m² đến 150 m²",
        value: JSON.stringify([100, 150])
    },
    {
        id: 6,
        label: "Từ 150 m² đến 200 m²",
        value: JSON.stringify([150, 200])
    },
    {
        id: 7,
        label: "Từ 200 m² đến 250 m²",
        value: JSON.stringify([200, 250])
    },
    {
        id: 8,
        label: "Từ 250 m² đến 300 m²",
        value: JSON.stringify([250, 300])
    },
    {
        id: 9,
        label: "Từ 300 m² đến 500 m²",
        value: JSON.stringify([300, 500])
    },
    {
        id: 10,
        label: "Trên 500 m²",
        value: JSON.stringify([500, Infinity])
    }
]