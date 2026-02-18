// ไฟล์นี้จะใช้จริงในโปรเจค Pokemon!

// Interface สำหรับ Pokemon Type
interface PokemonTypeInfo {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

// Interface สำหรับ Pokemon Stats
interface PokemonStat {
    base_stat: number;
    effort: number;
    stat: {
        name: string;
        url: string;
    };
}

// Interface หลักสำหรับ Pokemon
interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string;
        back_default: string | null;
        front_shiny: string | null;
    };
    types: PokemonTypeInfo[];
    stats: PokemonStat[];
}

// การใช้งาน
const pikachu: Pokemon = {
    id: 25,
    name: "pikachu",
    height: 4,
    weight: 60,
    sprites: {
        front_default: "https://raw.githubusercontent.com/.../25.png",
        back_default: null,
        front_shiny: null
    },
    types: [
        { slot: 1, type: { name: "electric", url: "..." } }
    ],
    stats: [
        { base_stat: 35, effort: 0, stat: { name: "hp", url: "..." } }
    ]
};

export type { Pokemon, PokemonTypeInfo, PokemonStat };