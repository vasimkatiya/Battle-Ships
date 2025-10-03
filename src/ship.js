

export class Ship{
    constructor(name,length)
    {
        this.name = name;
        this.lengths = length;
        this.hit = 0;
    }

    hit()
    {
        this.hit += 1;
    }

    isSunk()
    {
        return this.hit >= this.lengths;
    }

}