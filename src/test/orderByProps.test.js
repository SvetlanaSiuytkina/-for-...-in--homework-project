import orderByProps from '../orderByProps';

test('sorting by the order array and alphabetical sorting of the remaining keys', () => {
    const obj = {
        name: 'мечник',
        health: 10, 
        level: 2, 
        attack: 80, 
        defence: 40
    };
    const order = ['name', 'level'];
    const expected = [
        {key: 'name', value: 'мечник'}, 
        {key: 'level', value: 2},
        {key: 'attack', value: 80},
        {key: 'defence', value: 40},
        {key: 'health', value: 10}
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
});

test('checking for non-existent keys in the order array', () => {
    const obj = {a: 1, b: 2};
    const order = ['c', 'a'];
    const expected = [
        {key: 'a', value: 1},
        {key: 'b', value: 2}
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
});

test('checking how to work with an empty object', () => {
    const obj = {};
    const order = ['a', 'b'];
    expect(orderByProps(obj, order)).toEqual([]);
});

test('checking with an empty order array', () => {
    const obj = {a: 1, b: 2, c: 3};
    const order = [];
    const expected = [
        {key: 'a', value: 1},
        {key: 'b', value: 2},
        {key: 'c', value: 3}
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
});