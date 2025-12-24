export enum DamageType {
    PHYSICAL = 'PHYSICAL',
    MAGIC = 'MAGIC',
    FIRE = 'FIRE'

}
export interface AttackResults{
    damage: number;
    type: DamageType;
    message: string;
}
export class Character {
    public name: string;
    public hp: number;
    public maxHp: number;
    public attackPower: number;

    constructor(name: string, hp: number, maxHp: number, attackPower: number) {
        this.name = name;
        this.hp = hp;
        this.maxHp = maxHp;
        this.attackPower = attackPower;
    }
    get isAlive() :Boolean{
        return this.hp > 0 ;
    }

    takeDamage(amount: number, type: DamageType = DamageType.PHYSICAL ) {
        let finalDamage = amount;
        if (type === DamageType.FIRE){
            finalDamage = Math.floor(amount*1.2);
        }
        this.hp = Math.max(0, this.hp - finalDamage);
        return finalDamage ;
    }

}