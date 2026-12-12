class Attacker {
    attack!: () => void;
}

class Weapon implements Attacker {
    // type: String;
    damage: number;
    range: number;

    constructor(type: string, damage: number, range: number) {
        // this.type = type;
        this.damage = damage;
        this.range = range;
    }

    attack() {
        // console.log(`Attack by ${this.type} with ${this.damage} on ${this.range} range.`)
    }
}

class Sword extends Weapon {
    attack() {
        console.log(
            `Attack by sword with ${this.damage} damage on ${this.range} range.`,
        );
    }
}

class CrossBow extends Weapon {
    attack() {
        console.log(
            `Attack by crossbow with ${this.damage} damage on ${this.range} range..`,
        );
    }
}

class Character {
    name: string;
    weapon: Weapon;

    constructor(name: string, weapon: Weapon) {
        this.name = name;
        this.weapon = weapon;
    }

    changeWeapon(newWeapon: Weapon) {
        this.weapon = newWeapon;
    }

    attack() {
        this.weapon.attack();
    }
}

const sword = new Sword('sword', 15, 2);
const crossbow = new CrossBow('crossbow', 40, 100);

const character = new Character('Warrior', sword);
character.attack();

character.changeWeapon(crossbow);
character.attack();
