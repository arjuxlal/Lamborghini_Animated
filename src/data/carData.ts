
export const carData = {
    name: "Lamborghini Revuelto",
    price: "€500,000",
    phases: [
        {
            start: 0,
            end: 0.33,
            id: "hero",
            title: "Lamborghini Revuelto",
            subtitle: "The First V12 Hybrid HPEV",
            description: "A new paradigm in terms of performance, sportiness and driving pleasure.",
            action: "Inquire Now",
            stats: [
                { label: "0-100 KM/H", value: "2.5s" },
                { label: "TOP SPEED", value: ">350 KM/H" }
            ]
        },
        {
            start: 0.33,
            end: 0.66,
            id: "design",
            title: "Aerodynamic Excellence",
            subtitle: "Sculpted by the Wind",
            description: "Carbon fiber monocoque and high-downforce active aerodynamics.",
            stats: [
                { label: "CHASSIS", value: "Monofuselage" },
                { label: "WEIGHT", value: "1,772 KG" }
            ]
        },
        {
            start: 0.66,
            end: 1,
            id: "engine",
            title: "V12 Hybrid Power",
            subtitle: "1015 CV Total Output",
            description: "Naturally aspirated 6.5L V12 combined with three electric motors.",
            stats: [
                { label: "ENGINE", value: "6.5L V12" },
                { label: "TOTAL POWER", value: "1015 CV" }
            ]
        }
    ]
};
