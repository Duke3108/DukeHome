module.exports = {
    enumData: {
        pricings: ["Thường", "Đồng", "Bạc", "Vàng", "Kim Cương"],

        postStatus: ["Còn trống", "Đang đàm phán", "Đã bàn giao"],

        propertyTypes: [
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
        ],

        listingTypes: [
            "Bán",
            "Cho thuê"
        ],

        directions: [
            "Đông",
            "Tây",
            "Nam",
            "Bắc",
            "Đông Bắc",
            "Tây Bắc",
            "Đông Nam",
            "Tây Nam"
        ],

        pricingSeed: [
            {
                name: "Thường",
                isDisplayImmediately: false,
                isShowDescription: false,
                priority: 1,
                requireScore: 0,
                requireScoreNextLevel: 200000,
                expiredDay: 1,
                price: 0,
                imageUrl: "/svg/badge-stock/base.svg",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: "Đồng",
                isDisplayImmediately: false,
                isShowDescription: false,
                priority: 2,
                requireScore: 200000,
                requireScoreNextLevel: 1000000,
                expiredDay: 3,
                price: 2000000,
                imageUrl: "/svg/badge-stock/bronze.svg",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: "Bạc",
                isDisplayImmediately: true,
                isShowDescription: true,
                priority: 3,
                requireScore: 1000000,
                requireScoreNextLevel: 2000000,
                expiredDay: 7,
                price: 1000000,
                imageUrl: "/svg/badge-stock/silver.svg",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: "Vàng",
                isDisplayImmediately: false,
                isShowDescription: false,
                priority: 4,
                requireScore: 2000000,
                requireScoreNextLevel: 5000000,
                expiredDay: 30,
                price: 2000000,
                imageUrl: "/svg/badge-stock/gold.svg",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: "Kim Cương",
                isDisplayImmediately: false,
                isShowDescription: false,
                priority: 5,
                requireScore: 5000000,
                requireScoreNextLevel: 0,
                expiredDay: 365,
                price: 5000000,
                imageUrl: "/svg/badge-stock/diamond.svg",
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]
    }
}