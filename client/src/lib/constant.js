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